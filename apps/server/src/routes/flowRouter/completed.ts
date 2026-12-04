import { Router } from "express";
import { z } from "zod";
import u from "@/utils";
import { validateFields } from "@/lib/middleware";

export default Router().delete("/", validateFields({
  includeUnknown: z.enum(["true", "false"]).optional(),
}, "query"), async (req, res) => {
  const query = req.query.includeUnknown === "true" ? "?includeUnknown=true" : "";
  await u.flowRouter.forwardJson(req, res, `/v1/jobs/completed${query}`, { method: "DELETE" });
});
