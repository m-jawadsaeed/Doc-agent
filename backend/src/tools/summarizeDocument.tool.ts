import { tool } from "@langchain/core/tools";
import { z } from "zod";

import { prisma } from "../config/prisma.js";

import { llm } from "../services/llm.service.js";

export const summarizeDocumentTool = tool(
  async ({ documentId }) => {
    const chunks = await prisma.documentChunk.findMany({
      where: {
        documentId,
      },

      take: 20,
    });

    const text = chunks.map((chunk) => chunk.content).join("\n\n");

    const response = await llm.invoke(`
        Summarize
        the following document:

        ${text}
    `);

    return response.content;
  },

  {
    name: "summarize_document",

    description: "Create summary of uploaded document",

    schema: z.object({
      documentId: z.string(),
    }),
  },
);
