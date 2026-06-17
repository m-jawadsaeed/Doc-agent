import { AgentState } from "../state.js";

export async function answerNode(
  state: AgentState,
): Promise<Partial<AgentState>> {
  const last = state.messages[state.messages.length - 1];

  return {
    answer:
      typeof last.content === "string"
        ? last.content
        : JSON.stringify(last.content),
  };
}
