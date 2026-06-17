import { HumanMessage } from "@langchain/core/messages";
import { MessageRole } from "@prisma/client";

import { buildGraph } from "../agents/graph.js";
import { MessageRepository } from "../repositories/message.repository.js";
import { TokenService } from "./token.service.js";
import { CacheService } from "./cache.service.js";

export class ChatService {
  private readonly graph = buildGraph();

  private readonly messages = new MessageRepository();

  private readonly tokens = new TokenService();

  private readonly cache = new CacheService();

  public async ask(
    userId: string,
    conversationId: string,
    question: string,
  ): Promise<string> {
    const cacheKey = `chat:${conversationId}:${question}`;

    const cached = await this.cache.get(cacheKey);

    if (cached) {
      return cached;
    }

    await this.messages.create(
      conversationId,
      MessageRole.USER,
      question,
      this.tokens.countTokens(question),
    );

    const result = await this.graph.invoke({
      userId,
      conversationId,
      question,

      retrievedContext: [],

      answer: "",

      messages: [new HumanMessage(question)],
    });

    const answer = typeof result.answer === "string" ? result.answer : "";

    await this.messages.create(
      conversationId,
      MessageRole.ASSISTANT,
      answer,
      this.tokens.countTokens(answer),
    );

    await this.cache.set(cacheKey, answer, 3600);

    return answer;
  }
}
