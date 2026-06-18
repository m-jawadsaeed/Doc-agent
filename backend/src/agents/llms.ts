import { ChatGroq } from "@langchain/groq";
import { env } from "../config/env.js";

import { documentSearchTool } from "../tools/document-search.tool.js";

import { summarizeDocumentTool } from "../tools/summarizeDocument.tool.js";

import { getConversationHistoryTool } from "../tools/getConversationHistory.tool.js";

import { listUserDocumentsTool } from "../tools/listUserDocuments.tool.js";
import { getConversationMemoryTool } from "../tools/getConversationMemory.tool.js";

export const llm =new ChatGroq({
  apiKey: env.GROQ_API_KEY,
  model: "llama-3.3-70b-versatile",
});

export const llmWithTools = llm.bindTools([
  documentSearchTool,
  summarizeDocumentTool,
  getConversationHistoryTool,
  getConversationMemoryTool,
  listUserDocumentsTool,
]);
