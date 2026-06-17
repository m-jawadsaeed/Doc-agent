import { Annotation } from "@langchain/langgraph";

import { BaseMessage } from "@langchain/core/messages";

export const AgentStateAnnotation = Annotation.Root({
  userId: Annotation<string>(),

  conversationId: Annotation<string>(),

  question: Annotation<string>(),

  retrievedContext: Annotation<string[]>(),

  answer: Annotation<string>(),

  messages: Annotation<BaseMessage[]>({
    reducer: (current, update) => [...current, ...update],

    default: () => [],
  }),
});

export type AgentState = typeof AgentStateAnnotation.State;
