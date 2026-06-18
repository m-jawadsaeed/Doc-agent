import { Router } from "express";

import { ChatController } from "../controllers/chat.controller.js";

import { authenticate } from "../middleware/auth.middleware.js";

import { chatRateLimit } from "../middleware/rateLimit.middleware.js";

import { requestDedup } from "../middleware/requestDedup.middleware.js";

const router = Router();

const controller = new ChatController();

router.post("/ask", authenticate, chatRateLimit, requestDedup, controller.ask);

router.post(
  "/stream",
  authenticate,
  chatRateLimit,
  requestDedup,
  controller.stream,
);

router.post("/regenerate", authenticate, controller.regenerate);

export default router;
