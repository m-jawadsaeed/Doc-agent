import { AgentState } from "../state.js";

import { llmWithTools } from "../llms.js";

export async function agentNode(
  state: AgentState,
): Promise<Partial<AgentState>> {
  const response = await llmWithTools.invoke(state.messages);

  return {
    messages: [response],
  };
}
