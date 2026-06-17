import { Request, Response } from "express";

import { AnalyticsService } from "../services/analytics.service.js";

const analytics = new AnalyticsService();

export class AnalyticsController {
  dashboard = async (req: Request, res: Response): Promise<void> => {
    const data = await analytics.getDashboard(req.user!.userId);

    res.json(data);
  };
}
