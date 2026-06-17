import { Request, Response } from "express";

import { DocumentService } from "../services/document.service.js";

const service = new DocumentService();

export class DocumentController {
  upload = async (req: Request, res: Response): Promise<void> => {
    if (!req.file || !req.user) {
      res.status(400).json({
        message: "File required",
      });

      return;
    }

    const document = await service.uploadDocument(
      req.user.userId,
      req.file.originalname,
      req.file.path,
    );

    res.status(202).json(document);
  };
}
