import {
  HumanMessage,
  AIMessage,
  SystemMessage,
} from "@langchain/core/messages";

import { MessageRole } from "@prisma/client";

import { buildGraph } from "../agents/graph.js";

import { MessageRepository } from "../repositories/message.repository.js";

import { TokenService } from "./token.service.js";

import { SemanticCacheService } from "./semantic-cache.service.js";

import { ConversationMemoryService } from "./conversation-memory.service.js";

export class ChatService {
  private readonly graph = buildGraph();

  private readonly messages = new MessageRepository();

  private readonly tokens = new TokenService();

  private readonly cache = new SemanticCacheService();

  private readonly memory = new ConversationMemoryService();

  public async ask(
    userId: string,
    conversationId: string,
    question: string,
  ): Promise<string> {
    const cacheKey = `chat:${conversationId}:${question.trim().toLowerCase()}`;

    const cached = await this.cache.get(cacheKey);

    if (cached) {
      return cached;
    }

    const history = await this.messages.getRecentHistory(conversationId, 20);

    const memorySummary = await this.memory.getMemory(conversationId);

    const langchainHistory = history.map((message) => {
      if (message.role === MessageRole.USER) {
        return new HumanMessage(message.content);
      }

      return new AIMessage(message.content);
    });

    await this.messages.create(
      conversationId,
      MessageRole.USER,
      question,
      this.tokens.countTokens(question),
    );

    const result = await this.graph.invoke({
      userId,

      conversationId,

      messages: [
        new SystemMessage(`

Conversation Memory:

${memorySummary ?? "No memory available"}
`),

        ...langchainHistory,

        new HumanMessage(question),
      ],
    });

    const answer = result.messages?.at(-1)?.content?.toString() ?? "";

    await this.messages.create(
      conversationId,
      MessageRole.ASSISTANT,
      answer,
      this.tokens.countTokens(answer),
    );

    await this.memory.updateMemory(conversationId);

    await this.cache.set(cacheKey, answer, 3600);

    return answer;
  }

  public async *streamAnswer(
    userId: string,
    conversationId: string,
    question: string,
  ) {
    const history = await this.messages.getRecentHistory(conversationId, 20);

    const memorySummary = await this.memory.getMemory(conversationId);

    const messages = [
      new SystemMessage(`

Conversation Memory:

${memorySummary ?? "No memory available"}
`),

      ...history.map((item) => {
        if (item.role === MessageRole.USER) {
          return new HumanMessage(item.content);
        }

        return new AIMessage(item.content);
      }),

      new HumanMessage(question),
    ];

    const stream = await this.graph.stream({
      userId,

      conversationId,

      messages,
    });

    let finalAnswer = "";

    for await (const chunk of stream) {
      const content = chunk.messages?.at(-1)?.content?.toString() ?? "";

      if (!content) {
        continue;
      }

      finalAnswer += content;

      yield content;
    }

    await this.messages.create(
      conversationId,
      MessageRole.USER,
      question,
      this.tokens.countTokens(question),
    );

    await this.messages.create(
      conversationId,
      MessageRole.ASSISTANT,
      finalAnswer,
      this.tokens.countTokens(finalAnswer),
    );

    await this.memory.updateMemory(conversationId);
  }
}
