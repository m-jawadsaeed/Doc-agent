import { Router } from "express";
import { AnalyticsController } from "../controllers/analytics.controller.js";
import { authenticate } from "../middleware/auth.middleware.js";

const router = Router();

const controller = new AnalyticsController();

router.get("/dashboard", authenticate, controller.dashboard);

export default router;
