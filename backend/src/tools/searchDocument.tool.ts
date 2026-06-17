import { tool } from "@langchain/core/tools";
import { z } from "zod";
import { RagService } from "../services/rag.service.js";
const ragService = new RagService();
export const searchDocumentTool = tool(
  async ({ query }: { query: string }) => {
    const results = await ragService.retrieve(query, 5);
    return JSON.stringify(results);
  },
  {
    name: "searchDocument",
    description: "Search user uploaded documents",
    schema: z.object({ query: z.string() }),
  },
);
