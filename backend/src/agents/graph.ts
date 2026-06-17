import { createReactAgent }
from "@langchain/langgraph/prebuilt";

import { llm }
from "../services/llm.service.js";

import { documentSearchTool }
from "../tools/document-search.tool.js";

export function buildGraph() {
  return createReactAgent({
    llm,

    tools: [
      documentSearchTool,
    ],
  });
}
