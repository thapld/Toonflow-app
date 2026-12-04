import { error, success } from "@/lib/responseFormat";
import type { Request, Response } from "express";
import conf from "@/utils/conf";
import { getAppOrigin, assertAppRequest } from "@/utils/mcp/control";
import * as multiTenant from "@/utils/multiTenant";

export interface FlowRouterConnection {
  baseUrl: string;
  apiKey: string;
}

const requestTimeoutMs = 15_000;
const healthTimeoutMs = 2_500;

function sanitizeText(value: string, apiKey: string): string {
  let clean = value.replace(/Bearer\s+\S+/gi, "Bearer [REDACTED]");
  if (apiKey.length >= 4) clean = clean.replaceAll(apiKey, "[REDACTED]");
  return clean;
}

function sanitizeJsonValue(value: unknown, apiKey: string): unknown {
  if (typeof value === "string") return sanitizeText(value, apiKey);
  if (Array.isArray(value)) return value.map(item => sanitizeJsonValue(item, apiKey));
  if (!value || typeof value !== "object") return value;
  const result: Record<string, unknown> = {};
  for (const [key, item] of Object.entries(value)) {
    if (/^(?:apiKey|authorization|cookie|password|secret)$/i.test(key)) continue;
    result[key] = sanitizeJsonValue(item, apiKey);
  }
  return result;
}

function normalizeBaseUrl(raw: unknown): string {
  if (typeof raw !== "string") return "";
  const trimmed = raw.trim().replace(/\/+$/, "").replace(/\/v1$/, "");
  if (!trimmed || !URL.canParse(trimmed)) return "";
  const parsed = new URL(trimmed);
  if (parsed.protocol !== "http:" && parsed.protocol !== "https:") return "";
  return trimmed;
}

export function readStoredConfig(): FlowRouterConnection | null {
  const configs = conf.get("settings", {}).mediaProviderConfigs;
  if (!configs || typeof configs !== "object" || Array.isArray(configs)) return null;
  const entry = (configs as Record<string, unknown>).flowRouter;
  if (!entry || typeof entry !== "object" || Array.isArray(entry)) return null;
  const record = entry as Record<string, unknown>;
  const baseUrl = normalizeBaseUrl(record.baseUrl);
  const apiKey = typeof record.apiKey === "string" ? record.apiKey.trim() : "";
  if (!baseUrl || !apiKey) return null;
  return { baseUrl, apiKey };
}

export function assertTaskCenterAccess(req: Request, requireWorkspaceHeader = true): void {
  if (multiTenant.isEnabled() && multiTenant.requestIdentity(req)?.role === "user") {
    throw Object.assign(new Error("当前账号无权访问 Task Center"), { status: 403 });
  }
  if (requireWorkspaceHeader) assertAppRequest(req);
  else getAppOrigin(req);
}

export function requireFlowRouterConfig(): FlowRouterConnection {
  const config = readStoredConfig();
  if (!config) {
    throw Object.assign(new Error("flow-router 尚未配置地址或 API Key"), { status: 503 });
  }
  return config;
}

export async function getStatusSnapshot() {
  const config = readStoredConfig();
  if (!config) {
    return { configured: false, online: false };
  }
  const host = new URL(config.baseUrl).host;
  try {
    const response = await fetch(`${config.baseUrl}/healthz`, {
      signal: AbortSignal.timeout(healthTimeoutMs),
    });
    if (!response.ok) return { configured: true, online: false, host };
    const health = sanitizeJsonValue(await response.json(), config.apiKey) as Record<string, unknown>;
    return { configured: true, online: true, host, ...health };
  } catch {
    return { configured: true, online: false, host };
  }
}

export async function proxyJson(
  pathAndQuery: string,
  init: { method?: "GET" | "POST" | "DELETE" } = {},
): Promise<{ status: number; data: unknown; message: string }> {
  const config = requireFlowRouterConfig();
  let response: globalThis.Response;
  try {
    response = await fetch(`${config.baseUrl}${pathAndQuery}`, {
      method: init.method ?? "GET",
      headers: { Authorization: `Bearer ${config.apiKey}` },
      signal: AbortSignal.timeout(requestTimeoutMs),
    });
  } catch (error) {
    const reason = sanitizeText(error instanceof Error ? error.message : String(error), config.apiKey);
    throw Object.assign(new Error(`无法连接 flow-router: ${reason}`), { status: 503 });
  }

  const rawText = await response.text();
  let parsed: unknown = null;
  try {
    parsed = rawText ? sanitizeJsonValue(JSON.parse(rawText), config.apiKey) : null;
  } catch {
    parsed = rawText ? sanitizeText(rawText, config.apiKey) : null;
  }

  if (response.ok) {
    return { status: response.status, data: parsed, message: "success" };
  }

  const errObj = parsed && typeof parsed === "object" && "error" in parsed
    ? (parsed as { error?: { message?: unknown; code?: unknown } }).error
    : undefined;
  const message = typeof errObj?.message === "string"
    ? errObj.message
    : typeof parsed === "string" && parsed
      ? parsed.slice(0, 300)
      : `flow-router HTTP ${response.status}`;
  return { status: response.status, data: parsed, message };
}

export async function forwardJson(
  req: Request,
  res: Response,
  pathAndQuery: string,
  init: { method?: "GET" | "POST" | "DELETE" } = {},
): Promise<void> {
  assertTaskCenterAccess(req, true);
  const result = await proxyJson(pathAndQuery, init);
  res.set("Cache-Control", "no-store");
  if (result.status >= 200 && result.status < 300) {
    res.status(result.status).json(success(result.data));
    return;
  }
  res.status(result.status).json(error(result.message, result.data, result.status));
}

export async function proxySseStream(
  req: Request,
  res: Response,
  options: { interval?: number; heartbeat?: number },
): Promise<void> {
  assertTaskCenterAccess(req, false);
  const config = requireFlowRouterConfig();
  const params = new URLSearchParams();
  if (options.interval !== undefined) params.set("interval", String(options.interval));
  if (options.heartbeat !== undefined) params.set("heartbeat", String(options.heartbeat));
  const query = params.toString() ? `?${params.toString()}` : "";

  const controller = new AbortController();
  const closeUpstream = () => {
    controller.abort();
    req.off("aborted", closeUpstream);
    res.off("close", closeUpstream);
    req.socket.off("close", closeUpstream);
  };
  req.once("aborted", closeUpstream);
  res.once("close", closeUpstream);
  req.socket.once("close", closeUpstream);

  let upstream: globalThis.Response;
  try {
    upstream = await fetch(`${config.baseUrl}/v1/jobs/stream${query}`, {
      headers: { Authorization: `Bearer ${config.apiKey}` },
      signal: controller.signal,
    });
  } catch (error) {
    closeUpstream();
    const reason = sanitizeText(error instanceof Error ? error.message : String(error), config.apiKey);
    throw Object.assign(new Error(`无法连接 flow-router SSE: ${reason}`), { status: 503 });
  }

  if (!upstream.ok || !upstream.body) {
    const errText = sanitizeText(await upstream.text().catch(() => ""), config.apiKey);
    closeUpstream();
    throw Object.assign(new Error(errText || `flow-router SSE HTTP ${upstream.status}`), { status: upstream.status || 502 });
  }

  res.set({
    "Content-Type": "text/event-stream; charset=utf-8",
    "Cache-Control": "no-cache, no-transform",
    "X-Accel-Buffering": "no",
  });
  res.flushHeaders();
  res.write(": connected\n\n");

  const reader = upstream.body.getReader();
  const decoder = new TextDecoder();
  try {
    while (!res.destroyed && !controller.signal.aborted) {
      const { done, value } = await reader.read();
      if (done) break;
      const chunkText = sanitizeText(decoder.decode(value, { stream: true }), config.apiKey);
      if (chunkText && !res.destroyed && !res.writableEnded) {
        const ok = res.write(chunkText);
        if (!ok) {
          await new Promise<void>(resolve => res.once("drain", resolve));
        }
      }
    }
  } catch {
    // Client aborted or upstream disconnected; end response cleanly so client can reconnect/poll.
  } finally {
    await reader.cancel().catch(() => {});
    closeUpstream();
    if (!res.writableEnded) res.end();
  }
}
