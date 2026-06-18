import { ChatGoogleGenerativeAI } from "@langchain/google-genai";
import { env } from "../config/env.js";
import { documentSearchTool } from "../tools/document-search.tool.js";

import { summarizeDocumentTool } from "../tools/summarizeDocument.tool.js";

import { getConversationHistoryTool } from "../tools/getConversationHistory.tool.js";

import { getConversationMemoryTool } from "../tools/getConversationMemory.tool.js";

import { listUserDocumentsTool } from "../tools/listUserDocuments.tool.js";

export const llm = new ChatGoogleGenerativeAI({
  apiKey: env.GEMINI_API_KEY,
  model: "gemini-2.5-flash",

  temperature: 0,
});

export const llmWithTools = llm.bindTools([
  documentSearchTool,
  summarizeDocumentTool,
  getConversationHistoryTool,
  getConversationMemoryTool,
  listUserDocumentsTool,
]);

export const SYSTEM_PROMPT = `
You are a production RAG assistant.

Always use tools.

Never hallucinate.

Use document_search when
answer requires uploaded files.

Use memory tool when
conversation context is needed.

Cite retrieved documents.
`;
