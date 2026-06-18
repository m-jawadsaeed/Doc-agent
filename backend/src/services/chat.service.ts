import { HumanMessage, AIMessage, BaseMessage } from "@langchain/core/messages";

import { Message, MessageRole } from "@prisma/client";

import { buildGraph } from "../agents/graph.js";

import { MessageRepository } from "../repositories/message.repository.js";

import { TokenService } from "./token.service.js";

import { SemanticCacheService } from "./semantic-cache.service.js";

import { ConversationMemoryService } from "./conversation-memory.service.js";

import { setToolContext } from "../tools/tool-context.js";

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
    const cacheKey = `${conversationId}:${question.trim().toLowerCase()}`;

    const cached = await this.cache.get(cacheKey);

    if (cached) {
      return cached;
    }

    setToolContext({
      userId,
      conversationId,
    });

    const history = await this.messages.getRecentHistory(conversationId, 20);

    const langchainHistory: BaseMessage[] = history.map(
      (message: Message): BaseMessage => {
        if (message.role === MessageRole.USER) {
          return new HumanMessage(message.content);
        }

        return new AIMessage(message.content);
      },
    );

    await this.messages.create(
      conversationId,
      MessageRole.USER,
      question,
      this.tokens.countTokens(question),
    );

    const result = await this.graph.invoke({
      messages: [...langchainHistory, new HumanMessage(question)],
    });

    const graphState = result as {
      messages?: BaseMessage[];
    };

    const lastMessage = graphState.messages?.[graphState.messages.length - 1];

    const answer = lastMessage?.content?.toString() ?? "";

    await this.messages.create(
      conversationId,
      MessageRole.ASSISTANT,
      answer,
      this.tokens.countTokens(answer),
    );

    await this.memory.updateMemory(conversationId);

    await this.cache.set(cacheKey, answer);

    return answer;
  }

  public async *streamAnswer(
    userId: string,
    conversationId: string,
    question: string,
  ): AsyncGenerator<string> {
    setToolContext({
      userId,
      conversationId,
    });

    const history = await this.messages.getRecentHistory(conversationId, 20);

    const messages: BaseMessage[] = history.map(
      (message: Message): BaseMessage => {
        if (message.role === MessageRole.USER) {
          return new HumanMessage(message.content);
        }

        return new AIMessage(message.content);
      },
    );

    messages.push(new HumanMessage(question));

    const stream = await this.graph.stream({
      messages,
    });

    let finalAnswer = "";

    for await (const chunk of stream) {
      if (!chunk || typeof chunk !== "object") {
        continue;
      }

      const firstValue = Object.values(chunk)[0];

      const state = firstValue as {
        messages?: BaseMessage[];
      };

      const lastMessage = state.messages?.[state.messages.length - 1];

      const content = lastMessage?.content?.toString() ?? "";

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
  public async regenerate(
    userId: string,
    conversationId: string,
  ): Promise<string> {
    const history = (
      await this.messages.getRecentHistory(conversationId, 20)
    ).reverse();

    const lastUserMessage = [...history]
      .reverse()
      .find((message) => message.role === MessageRole.USER);

    if (!lastUserMessage) {
      return "";
    }

    return this.ask(userId, conversationId, lastUserMessage.content);
  }
}
