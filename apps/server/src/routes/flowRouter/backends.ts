import { Router } from "express";
import u from "@/utils";

export default Router().get("/", async (req, res) => {
  await u.flowRouter.forwardJson(req, res, "/v1/backends");
});
