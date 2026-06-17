import { tool } from "@langchain/core/tools";

import { z } from "zod";

import { RetrievalService } from "../services/retrieval.service.js";

const retrieval = new RetrievalService();

export const documentSearchTool = tool(
  async ({ userId, question }) => {
    const result = await retrieval.retrieve(userId, question);

    return JSON.stringify({
      context: result.context,

      sources: result.sources,
    });
  },
  {
    name: "document_search",

    description: "Search uploaded documents using vector retrieval",

    schema: z.object({
      userId: z.string(),

      question: z.string(),
    }),
  },
);
