import { Router } from "express";
import { z } from "zod";
import u from "@/utils";
import { validateFields } from "@/lib/middleware";

export default Router().get("/", validateFields({
  window: z.enum(["1h", "24h", "7d"]).optional(),
}, "query"), async (req, res) => {
  const win = typeof req.query.window === "string" && req.query.window ? `?window=${req.query.window}` : "";
  await u.flowRouter.forwardJson(req, res, `/v1/stats${win}`);
});
