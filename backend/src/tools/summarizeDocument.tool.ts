import { tool } from "@langchain/core/tools";
import { z } from "zod";

import { prisma } from "../config/prisma.js";

export const summarizeDocumentTool = tool(
  async ({ documentId }: { documentId: string }) => {
    const chunks = await prisma.documentChunk.findMany({
      where: {
        documentId,
      },
      take: 20,
    });

    return chunks.map((chunk) => chunk.content).join("\n");
  },
  {
    name: "summarizeDocument",
    description: "Retrieve document content for summary",
    schema: z.object({
      documentId: z.string(),
    }),
  },
);
