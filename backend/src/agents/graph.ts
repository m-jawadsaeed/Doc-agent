import { END, START, StateGraph } from "@langchain/langgraph";
import { AIMessage } from "@langchain/core/messages";

import { AgentState, AgentStateAnnotation } from "./state.js";

import { agentNode } from "./nodes/agent.node.js";
import { toolsNode } from "./nodes/tools.node.js";
import { answerNode } from "./nodes/answer.node.js";

function shouldUseTools(state: AgentState): "tools" | "finalAnswer" {
  const last = state.messages[state.messages.length - 1];

  if (
    last instanceof AIMessage &&
    Array.isArray(last.tool_calls) &&
    last.tool_calls.length > 0
  ) {
    return "tools";
  }

  return "finalAnswer";
}

export function buildGraph() {
  const graph = new StateGraph(AgentStateAnnotation)
    .addNode("agent", agentNode)
    .addNode("tools", toolsNode)
    .addNode("finalAnswer", answerNode);

  graph.addEdge(START, "agent");

  graph.addConditionalEdges("agent", shouldUseTools, {
    tools: "tools",
    finalAnswer: "finalAnswer",
  });

  graph.addEdge("tools", "agent");

  graph.addEdge("finalAnswer", END);

  return graph.compile();
}
