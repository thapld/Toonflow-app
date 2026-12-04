import { Router } from "express";
import { z } from "zod";
import u from "@/utils";
import { validateFields } from "@/lib/middleware";

export default Router().post("/", validateFields({
  id: z.string().trim().min(1).max(160),
  force: z.boolean().optional(),
}), async (req, res) => {
  const id = String(req.body.id).trim();
  const query = req.body.force === true ? "?force=true" : "";
  await u.flowRouter.forwardJson(req, res, `/v1/jobs/${encodeURIComponent(id)}${query}`, { method: "DELETE" });
});
