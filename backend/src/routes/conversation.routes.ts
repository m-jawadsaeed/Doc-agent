import { Router } from "express";

import { authenticate } from "../middleware/auth.middleware.js";

import { ConversationController } from "../controllers/conversation.controller.js";

const router = Router();

const controller = new ConversationController();

router.use(authenticate);

router.get("/", controller.list);
router.get("/:id/messages", controller.messages);
router.get("/:id", controller.getById);

router.post("/", controller.create);

router.delete("/:id", controller.delete);

export default router;
