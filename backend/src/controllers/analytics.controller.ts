import { Request, Response } from "express";
import { AnalyticsService } from "../services/analytics.service.js";

const analytics = new AnalyticsService();

export class AnalyticsController {
  dashboard = async (req: Request, res: Response): Promise<void> => {
    try {
      const userId = req.user?.userId;

      if (!userId) {
        res.status(401).json({
          message: "Unauthorized",
        });
        return;
      }

      const data = await analytics.dashboard(userId);

      res.json({
        ...data,
        tokenUsage: 0,
        averageResponseTime: 0,
      });
    } catch (error) {
      console.error(error);

      res.status(500).json({
        message: "Failed to load analytics",
      });
    }
  };
}
