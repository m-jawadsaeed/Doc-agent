import { Router } from "express";

import healthRoutes from "./health.routes.js";
import authRoutes from "./auth.routes.js";
import documentRoutes from "../routes/document.routes.js"
import { chatRateLimit } from "../middleware/rateLimit.middleware.js";
const router = Router();

router.use("/health", healthRoutes);

router.use("/auth", authRoutes);
router.use("/documents", documentRoutes);
router.post("/ask", chatRateLimit);
export default router;
