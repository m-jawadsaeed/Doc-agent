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

  getAll = async (req: Request, res: Response): Promise<void> => {
    const docs = await service.getUserDocuments(req.user!.userId);

    res.json(docs);
  };

  deleteDocument = async (req: Request, res: Response): Promise<void> => {
    const id = String(req.params.id);

    await service.deleteDocument(id, req.user!.userId);

    res.json({
      success: true,
    });
  };
}
