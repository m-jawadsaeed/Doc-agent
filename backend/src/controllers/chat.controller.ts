import { Request, Response } from "express";
import OpenAI from "openai";
import { ChatService } from "../services/chat.service.js";
import { env } from "../config/env.js";
const chatService = new ChatService();
const openai = new OpenAI({ apiKey: env.OPENAI_API_KEY });
export class ChatController {
  public ask = async (req: Request, res: Response): Promise<void> => {
    const { conversationId, question } = req.body as {
      conversationId: string;
      question: string;
    };
    if (!req.user) {
      res.status(401).json({ success: false, message: "Unauthorized" });
      return;
    }
    const answer = await chatService.ask(
      req.user.userId,
      conversationId,
      question,
    );
    res.status(200).json({ success: true, answer });
  };
  public stream = async (req: Request, res: Response): Promise<void> => {
    const { question } = req.body as { question: string };
    res.setHeader("Content-Type", "text/event-stream");
    res.setHeader("Cache-Control", "no-cache");
    res.setHeader("Connection", "keep-alive");
    res.flushHeaders();
    try {
      const stream = await openai.responses.stream({
        model: "gpt-4o-mini",
        input: question,
      });
      for await (const event of stream) {
        if (event.type === "response.output_text.delta") {
          res.write(`data: ${event.delta}\n\n`);
        }
      }
      res.write("event: end\ndata: done\n\n");
      res.end();
    } catch (error) {
      res.write(
        `event: error\ndata: ${error instanceof Error ? error.message : "Unknown error"}\n\n`,
      );
      res.end();
    }
  };
}
