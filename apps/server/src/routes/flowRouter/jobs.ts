import { Router } from "express";
import { z } from "zod";
import u from "@/utils";
import { validateFields } from "@/lib/middleware";

export default Router().get("/", validateFields({
  status: z.enum(["queued", "submitting", "running", "succeeded", "failed", "cancelled", "unknown_submission"]).optional(),
  backend: z.enum(["flow", "muse", "dola"]).optional(),
  model: z.string().max(160).optional(),
  batchId: z.string().max(160).optional(),
  limit: z.coerce.number().int().min(1).max(200).optional(),
  cursor: z.string().max(256).optional(),
}, "query"), async (req, res) => {
  const params = new URLSearchParams();
  for (const key of ["status", "backend", "model", "batchId", "limit", "cursor"] as const) {
    const val = req.query[key];
    if (typeof val === "string" && val) params.set(key, val);
  }
  const query = params.toString() ? `?${params.toString()}` : "";
  await u.flowRouter.forwardJson(req, res, `/v1/jobs${query}`);
});
