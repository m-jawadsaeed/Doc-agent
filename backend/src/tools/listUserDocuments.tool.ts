import { tool } from "@langchain/core/tools";
import { z } from "zod";

import { prisma } from "../config/prisma.js";

export const listUserDocumentsTool = tool(
  async ({ userId }) => {
    const docs = await prisma.document.findMany({
      where: {
        userId,
      },

      select: {
        id: true,
        filename: true,
        status: true,
        createdAt: true,
      },

      orderBy: {
        createdAt: "desc",
      },
    });

    return JSON.stringify(docs);
  },

  {
    name: "list_user_documents",

    description: "List all user uploaded documents",

    schema: z.object({
      userId: z.string(),
    }),
  },
);
