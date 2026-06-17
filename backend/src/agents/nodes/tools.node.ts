import { ToolNode } from "@langchain/langgraph/prebuilt";

import { searchDocumentTool } from "../../tools/document-search.tool.js";

import { summarizeDocumentTool } from "../../tools/summarizeDocument.tool.js";

import { getConversationHistoryTool } from "../../tools/getConversationHistory.tool.js";

import { listUserDocumentsTool } from "../../tools/listUserDocuments.tool.js";

export const toolsNode = new ToolNode([
  searchDocumentTool,
  summarizeDocumentTool,
  getConversationHistoryTool,
  listUserDocumentsTool,
]);
