import { Router } from "express";
import { z } from "zod";
import u from "@/utils";
import { validateFields } from "@/lib/middleware";

export default Router().get("/", validateFields({
  refresh: z.enum(["true", "false"]).optional(),
}, "query"), async (req, res) => {
  const query = req.query.refresh === "true" ? "?refresh=true" : "";
  await u.flowRouter.forwardJson(req, res, `/v1/accounts${query}`);
});
