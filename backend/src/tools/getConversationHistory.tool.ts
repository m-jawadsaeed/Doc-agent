import { tool } from "@langchain/core/tools";
import { z } from "zod";

import { prisma } from "../config/prisma.js";

export const getConversationHistoryTool = tool(
  async ({ conversationId }) => {
    const messages = await prisma.message.findMany({
      where: {
        conversationId,
      },

      orderBy: {
        createdAt: "asc",
      },

      take: 50,
    });

    return JSON.stringify(messages);
  },

  {
    name: "get_conversation_history",

    description: "Get previous messages from a conversation",

    schema: z.object({
      conversationId: z.string(),
    }),
  },
);
