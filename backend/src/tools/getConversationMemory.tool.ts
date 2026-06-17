import { tool } from "@langchain/core/tools";

import { z } from "zod";

import { ConversationMemoryRepository } from "../repositories/conversationMemory.repository.js";

const repo = new ConversationMemoryRepository();

export const getConversationMemoryTool = tool(
  async ({ conversationId }) => {
    const memory = await repo.get(conversationId);

    return memory?.summary ?? "No memory found";
  },

  {
    name: "getConversationMemory",

    description: "Get long term conversation memory",

    schema: z.object({
      conversationId: z.string(),
    }),
  },
);
