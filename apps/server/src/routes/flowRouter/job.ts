import { Router } from "express";
import { z } from "zod";
import u from "@/utils";
import { validateFields } from "@/lib/middleware";

export default Router().get("/", validateFields({
  id: z.string().trim().min(1).max(160),
}, "query"), async (req, res) => {
  const id = String(req.query.id).trim();
  await u.flowRouter.forwardJson(req, res, `/v1/jobs/${encodeURIComponent(id)}`);
});
