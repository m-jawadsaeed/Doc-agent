import { tool } from "@langchain/core/tools";
import { z } from "zod";
import { MessageRepository } from "../repositories/message.repository.js";
const repository = new MessageRepository();
export const getConversationHistoryTool = tool(
  async ({ conversationId }: { conversationId: string }) => {
    const messages = await repository.getConversationMessages(conversationId);
    return JSON.stringify(messages);
  },
  {
    name: "getConversationHistory",
    description: "Load previous conversation messages",
    schema: z.object({ conversationId: z.string() }),
  },
);
