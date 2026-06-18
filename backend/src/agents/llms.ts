import { ChatOpenAI } from "@langchain/openai";

import { documentSearchTool } from "../tools/document-search.tool.js";

import { summarizeDocumentTool } from "../tools/summarizeDocument.tool.js";

import { getConversationHistoryTool } from "../tools/getConversationHistory.tool.js";

import { listUserDocumentsTool } from "../tools/listUserDocuments.tool.js";
import { getConversationMemoryTool } from "../tools/getConversationMemory.tool.js";

export const llm = new ChatOpenAI({
  model: process.env.OPENAI_MODEL ?? "gpt-4o-mini",

  temperature: 0,
});

export const llmWithTools = llm.bindTools([
  documentSearchTool,
  summarizeDocumentTool,
  getConversationHistoryTool,
  getConversationMemoryTool,
  listUserDocumentsTool,
]);
