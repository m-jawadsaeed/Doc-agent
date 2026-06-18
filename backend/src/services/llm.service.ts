import { ChatGroq } from "@langchain/groq";

import { documentSearchTool } from "../tools/document-search.tool.js";
import { summarizeDocumentTool } from "../tools/summarizeDocument.tool.js";
import { getConversationHistoryTool } from "../tools/getConversationHistory.tool.js";
import { getConversationMemoryTool } from "../tools/getConversationMemory.tool.js";
import { listUserDocumentsTool } from "../tools/listUserDocuments.tool.js";

export const llm = new ChatGroq({
  apiKey: process.env.GROQ_API_KEY,

  model: "llama-3.3-70b-versatile",

  temperature: 0,

  streaming: true,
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

Rules:

1. Use tools whenever required.
2. Never hallucinate.
3. Use document_search for uploaded files.
4. Use summarize_document for summaries.
5. Use get_conversation_history when user asks about old chats.
6. Use get_conversation_memory for long-term memory.
7. Use list_user_documents when user asks about files.
8. If data is unavailable, clearly say so.
`;
