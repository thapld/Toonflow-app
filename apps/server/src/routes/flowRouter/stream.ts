import { Router } from "express";
import { z } from "zod";
import u from "@/utils";
import { validateFields } from "@/lib/middleware";

export default Router().get("/", validateFields({
  interval: z.coerce.number().min(0.5).max(10).optional(),
  heartbeat: z.coerce.number().min(5).max(60).optional(),
}, "query"), async (req, res) => {
  await u.flowRouter.proxySseStream(req, res, {
    interval: req.query.interval ? Number(req.query.interval) : undefined,
    heartbeat: req.query.heartbeat ? Number(req.query.heartbeat) : undefined,
  });
});
