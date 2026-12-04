import axios from "axios";
import { registerApiLanguage } from "@/lib/i18n";

export type JobStatus =
  | "queued"
  | "submitting"
  | "running"
  | "succeeded"
  | "failed"
  | "cancelled"
  | "unknown_submission";

export type BackendName = "flow" | "muse" | "dola";
export type ConnectionMode = "sse" | "polling" | "offline";

export interface JobAttempt {
  n: number;
  account: string | null;
  startedAt: string;
  endedAt: string | null;
  outcome: string | null;
  errorClass: string | null;
}

export interface JobErrorInfo {
  code: string;
  class: string;
  message: string;
  retryable: boolean;
}

export interface TaskJob {
  id: string;
  key: string;
  retryOf: string | null;
  model: string;
  upstreamModel: string;
  backend: BackendName;
  kind: "image" | "video";
  status: JobStatus;
  progress: number;
  step: string | null;
  queuePosition: number | null;
  etaSeconds: number | null;
  batchId: string | null;
  batchSize: number | null;
  attempts: JobAttempt[];
  createdAt: string;
  startedAt: string | null;
  updatedAt: string;
  completedAt: string | null;
  error: JobErrorInfo | null;
  result: Record<string, unknown> | null;
}

export interface LaneSnapshot {
  lane: string;
  backend: BackendName;
  kind: "image" | "video";
  running: number;
  maxRunning: number;
  queued: number;
  maxQueued: number;
  oldestWaitSeconds: number | null;
}

export interface QueueSnapshot {
  lanes: LaneSnapshot[];
  apiKeyActive: number;
  globalActive: number;
  globalMax: number;
}

export interface AccountRow {
  id: string;
  backend: BackendName;
  label: string;
  state: "online" | "cooling" | "disabled" | "expired" | "unknown";
  expiresAt: string | null;
  tier: string | null;
  credits: { remaining: number; unit: string } | null;
  today: { succeeded: number; failed: number };
  inFlight: number;
  cooldownUntil: string | null;
  lastUsedAt: string | null;
  lastError: { class: string; message: string } | null;
  proxy: string | null;
  source: { endpoint: string; fetchedAt: string; stale: boolean };
}

export interface AccountsPayload {
  data: AccountRow[];
  unreachableBackends: Record<string, string>;
}

export interface BackendHealthRow {
  backend: BackendName;
  status: "online" | "degraded" | "offline" | "unconfigured";
  reachable: boolean;
  accountsOnline: number;
  accountsTotal: number;
  detail?: string | null;
}

export interface ModelStatsRow {
  model: string;
  backend: BackendName;
  total: number;
  succeeded: number;
  failed: number;
  cancelled: number;
  unknownSubmission: number;
  errorsByClass: Record<string, number>;
  medianSeconds: number | null;
  p95Seconds: number | null;
}

export interface StatsResponse {
  window: string;
  models: ModelStatsRow[];
  backends: {
    backend: BackendName;
    total: number;
    succeeded: number;
    failed: number;
    errorsByClass: Record<string, number>;
    medianSeconds: number | null;
    p95Seconds: number | null;
  }[];
}

export interface RouterStatusSnapshot {
  configured: boolean;
  online: boolean;
  host?: string;
  modelsCount?: number;
  uptimeSeconds?: number;
}

const api = axios.create({
  baseURL: "/api/flowRouter",
  headers: { "x-toonflow-workspace": "1" },
});
registerApiLanguage(api);

type Envelope<T> = { code: number; data: T; message: string };

export async function fetchRouterStatus(): Promise<RouterStatusSnapshot> {
  const { data } = await api.get<Envelope<RouterStatusSnapshot>>("/status");
  return data.data;
}

export async function fetchJobs(params: { status?: string; limit?: number } = {}): Promise<{ data: TaskJob[]; nextCursor: string | null }> {
  const { data } = await api.get<Envelope<{ data: TaskJob[]; nextCursor: string | null }>>("/jobs", {
    params: { limit: params.limit ?? 100, ...(params.status ? { status: params.status } : {}) },
  });
  return data.data;
}

export async function fetchJob(id: string): Promise<TaskJob> {
  const { data } = await api.get<Envelope<TaskJob>>("/job", { params: { id } });
  return data.data;
}

export async function cancelJob(id: string, force = false): Promise<TaskJob> {
  const { data } = await api.post<Envelope<TaskJob>>("/cancel", { id, force });
  return data.data;
}

export async function retryJob(id: string, acknowledgePossibleCharge = false): Promise<TaskJob> {
  const { data } = await api.post<Envelope<TaskJob>>("/retry", { id, acknowledgePossibleCharge });
  return data.data;
}

export async function clearCompletedJobs(includeUnknown = false): Promise<{ deleted: number }> {
  const { data } = await api.delete<Envelope<{ deleted: number }>>("/completed", {
    params: includeUnknown ? { includeUnknown: "true" } : undefined,
  });
  return data.data;
}

export async function fetchQueueSnapshot(): Promise<QueueSnapshot> {
  const { data } = await api.get<Envelope<QueueSnapshot>>("/queue");
  return data.data;
}

export async function fetchAccounts(refresh = false): Promise<AccountsPayload> {
  const { data } = await api.get<Envelope<AccountsPayload>>("/accounts", {
    params: refresh ? { refresh: "true" } : undefined,
  });
  return data.data;
}

export async function fetchBackends(): Promise<BackendHealthRow[]> {
  const { data } = await api.get<Envelope<{ data: BackendHealthRow[] }>>("/backends");
  return data.data.data;
}

export async function fetchStats(window: "1h" | "24h" | "7d" = "24h"): Promise<StatsResponse> {
  const { data } = await api.get<Envelope<StatsResponse>>("/stats", { params: { window } });
  return data.data;
}

export function isTerminalStatus(status: JobStatus): boolean {
  return status === "succeeded" || status === "failed" || status === "cancelled" || status === "unknown_submission";
}

const reconnectDelaysMs = [1000, 2000, 4000, 8000, 16000, 30000] as const;
const pollingIntervalMs = 5000;
const sseMaxConsecutiveFailures = 3;

export interface StreamClientCallbacks {
  onJobsSnapshot: (jobs: TaskJob[]) => void;
  onJobUpdated: (job: TaskJob) => void;
  onJobDeleted: (id: string) => void;
  onQueueUpdated: (queue: QueueSnapshot) => void;
  onConnectionMode: (mode: ConnectionMode) => void;
}

export class TaskStreamClient {
  private source: EventSource | null = null;
  private reconnectTimer: ReturnType<typeof setTimeout> | null = null;
  private pollTimer: ReturnType<typeof setInterval> | null = null;
  private sseRetryTimer: ReturnType<typeof setTimeout> | null = null;
  private failureCount = 0;
  private stopped = false;

  constructor(private readonly callbacks: StreamClientCallbacks) {}

  start(): void {
    this.stopped = false;
    this.failureCount = 0;
    void this.syncSnapshot();
    this.connectSse();
  }

  stop(): void {
    this.stopped = true;
    this.clearTimers();
    this.closeSource();
    this.callbacks.onConnectionMode("offline");
  }

  private clearTimers(): void {
    if (this.reconnectTimer) clearTimeout(this.reconnectTimer);
    if (this.pollTimer) clearInterval(this.pollTimer);
    if (this.sseRetryTimer) clearTimeout(this.sseRetryTimer);
    this.reconnectTimer = null;
    this.pollTimer = null;
    this.sseRetryTimer = null;
  }

  private closeSource(): void {
    if (!this.source) return;
    this.source.close();
    this.source = null;
  }

  async syncSnapshot(): Promise<void> {
    if (this.stopped) return;
    try {
      const [jobsPage, queue] = await Promise.all([fetchJobs({ limit: 100 }), fetchQueueSnapshot()]);
      if (this.stopped) return;
      this.callbacks.onJobsSnapshot(jobsPage.data);
      this.callbacks.onQueueUpdated(queue);
    } catch {
      if (!this.source && !this.pollTimer && !this.stopped) {
        this.callbacks.onConnectionMode("offline");
      }
    }
  }

  private connectSse(): void {
    if (this.stopped) return;
    this.closeSource();
    const source = new EventSource("/api/flowRouter/stream?interval=2&heartbeat=15");
    this.source = source;

    source.addEventListener("open", () => {
      if (this.stopped) return;
      this.failureCount = 0;
      if (this.pollTimer) {
        clearInterval(this.pollTimer);
        this.pollTimer = null;
      }
      this.callbacks.onConnectionMode("sse");
    });

    source.addEventListener("job_updated", (event: MessageEvent<string>) => {
      if (this.stopped) return;
      try {
        this.callbacks.onJobUpdated(JSON.parse(event.data) as TaskJob);
      } catch { /* Ignore malformed SSE payload. */ }
    });

    source.addEventListener("job_deleted", (event: MessageEvent<string>) => {
      if (this.stopped) return;
      try {
        const parsed = JSON.parse(event.data) as { id?: string };
        if (parsed.id) this.callbacks.onJobDeleted(parsed.id);
      } catch { /* Ignore malformed SSE payload. */ }
    });

    source.addEventListener("queue_updated", (event: MessageEvent<string>) => {
      if (this.stopped) return;
      try {
        this.callbacks.onQueueUpdated(JSON.parse(event.data) as QueueSnapshot);
      } catch { /* Ignore malformed SSE payload. */ }
    });

    source.addEventListener("error", () => {
      if (this.stopped) return;
      this.closeSource();
      this.failureCount += 1;
      if (this.failureCount >= sseMaxConsecutiveFailures) {
        this.enterPollingFallback();
        return;
      }
      this.callbacks.onConnectionMode("offline");
      const delay = reconnectDelaysMs[Math.min(this.failureCount - 1, reconnectDelaysMs.length - 1)]!;
      this.reconnectTimer = setTimeout(() => this.connectSse(), delay);
    });
  }

  private enterPollingFallback(): void {
    if (this.stopped) return;
    this.callbacks.onConnectionMode("polling");
    if (!this.pollTimer) {
      this.pollTimer = setInterval(() => { void this.syncSnapshot(); }, pollingIntervalMs);
      void this.syncSnapshot();
    }
    if (!this.sseRetryTimer) {
      this.sseRetryTimer = setTimeout(() => {
        this.sseRetryTimer = null;
        this.failureCount = 0;
        this.connectSse();
      }, 30_000);
    }
  }
}
