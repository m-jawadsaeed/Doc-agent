import { createReactAgent } from "@langchain/langgraph/prebuilt";

import { llm } from "../services/llm.service.js";

import { documentSearchTool } from "../tools/document-search.tool.js";

import { summarizeDocumentTool } from "../tools/summarizeDocument.tool.js";

import { listUserDocumentsTool } from "../tools/listUserDocuments.tool.js";
import { getConversationMemoryTool } from "../tools/getConversationMemory.tool.js";

import { getConversationHistoryTool } from "../tools/getConversationHistory.tool.js";

export function buildGraph() {
  return createReactAgent({
    llm,

    tools: [
      documentSearchTool,

      summarizeDocumentTool,
      getConversationMemoryTool,

      listUserDocumentsTool,

      getConversationHistoryTool,
    ],

    messageModifier: `

You are a production RAG assistant.

Rules:

1. Use documentSearchTool whenever user asks about uploaded files.

2. Use summarizeDocumentTool when user asks for summary.

3. Use listUserDocumentsTool when user asks what files exist.

4. Use getConversationHistoryTool when user references previous chats.

5. Never hallucinate.

6. If information is not found in tools, say so.
   `,
  });
}
