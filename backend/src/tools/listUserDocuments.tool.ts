import { tool } from "@langchain/core/tools";
import { z } from "zod";
import { prisma } from "../config/prisma.js";
export const listUserDocumentsTool = tool(
  async ({ userId }: { userId: string }) => {
    const documents = await prisma.document.findMany({ where: { userId } });
    return JSON.stringify(documents);
  },
  {
    name: "listUserDocuments",
    description: "List uploaded user documents",
    schema: z.object({ userId: z.string() }),
  },
);
