import { Request, Response } from "express";
import { prisma } from "../config/prisma.js";

export class ConversationController {
  list = async (req: Request, res: Response): Promise<void> => {
    if (!req.user) {
      res.status(401).json({
        message: "Unauthorized",
      });
      return;
    }

    const userId = req.user.userId;

    const conversations = await prisma.conversation.findMany({
      where: {
        userId,
      },

      include: {
        messages: {
          take: 1,
          orderBy: {
            createdAt: "desc",
          },
        },
      },

      orderBy: {
        createdAt: "desc",
      },
    });

    res.json(conversations);
  };

  getById = async (req: Request, res: Response): Promise<void> => {
    if (!req.user) {
      res.status(401).json({
        message: "Unauthorized",
      });
      return;
    }

    const userId = req.user.userId;

    const id = String(req.params.id);

    const conversation = await prisma.conversation.findFirst({
      where: {
        id,
        userId,
      },

      include: {
        messages: {
          orderBy: {
            createdAt: "asc",
          },
        },
      },
    });

    if (!conversation) {
      res.status(404).json({
        message: "Conversation not found",
      });
      return;
    }

    res.json(conversation);
  };

  create = async (req: Request, res: Response): Promise<void> => {
    if (!req.user) {
      res.status(401).json({
        message: "Unauthorized",
      });
      return;
    }

    const userId = req.user.userId;

    const conversation = await prisma.conversation.create({
      data: {
        userId,
        title: "New Chat",
      },
    });

    res.status(201).json(conversation);
  };
  messages = async (req: Request, res: Response): Promise<void> => {
    if (!req.user) {
      res.status(401).json({
        message: "Unauthorized",
      });
      return;
    }

    const conversationId = String(req.params.id);

    const conversation = await prisma.conversation.findFirst({
      where: {
        id: conversationId,
        userId: req.user.userId,
      },
    });

    if (!conversation) {
      res.status(404).json({
        message: "Conversation not found",
      });
      return;
    }

    const messages = await prisma.message.findMany({
      where: {
        conversationId,
      },

      orderBy: {
        createdAt: "asc",
      },
    });

    res.json(messages);
  };

  delete = async (req: Request, res: Response): Promise<void> => {
    if (!req.user) {
      res.status(401).json({
        message: "Unauthorized",
      });
      return;
    }

    const userId = req.user.userId;

    const id = String(req.params.id);

    await prisma.conversation.deleteMany({
      where: {
        id,
        userId,
      },
    });

    res.json({
      success: true,
    });
  };
}
