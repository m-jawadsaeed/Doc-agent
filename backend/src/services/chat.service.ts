import { HumanMessage, AIMessage } from "@langchain/core/messages";

import { MessageRole } from "@prisma/client";

import { buildGraph } from "../agents/graph.js";

import { RetrievalService } from "./retrieval.service.js";

import { MessageRepository } from "../repositories/message.repository.js";

import { TokenService } from "./token.service.js";

import { CacheService } from "./cache.service.js";

export class ChatService {
  private readonly graph = buildGraph();

  private readonly retrieval = new RetrievalService();

  private readonly messages = new MessageRepository();

  private readonly tokens = new TokenService();

  private readonly cache = new CacheService();

  public async ask(
    userId: string,
    conversationId: string,
    question: string,
  ): Promise<string> {
    await this.messages.create(
      conversationId,
      MessageRole.USER,
      question,
      this.tokens.countTokens(question),
    );

    const context = await this.retrieval.retrieve(userId, question);

    const history = await this.messages.findConversationHistory(conversationId);

    if (history.length === 0) {
      await prisma.conversation.update({
        where: {
          id: conversationId,
        },

        data: {
          title: question.substring(0, 60),
        },
      });
    }

    const langchainMessages = history.map((message) =>
      message.role === MessageRole.USER
        ? new HumanMessage(message.content)
        : new AIMessage(message.content),
    );

    langchainMessages.push(new HumanMessage(question));

    const result = await this.graph.invoke({
      userId,

      conversationId,

      question,

      retrievedContext: [context],

      answer: "",

      messages: langchainMessages,
    });

    const answer = String(result.answer ?? "");

    await this.messages.create(
      conversationId,
      MessageRole.ASSISTANT,
      answer,
      this.tokens.countTokens(answer),
    );

    return answer;
  }
  public async *streamAnswer(
    userId: string,
    conversationId: string,
    question: string,
  ) {
    const context = await this.retrieval.retrieve(userId, question);

    const stream = await llm.stream(
      `
      Context:

      ${context}

      Question:

      ${question}
      `,
    );

    let finalAnswer = "";

    for await (const chunk of stream) {
      const token = chunk.content?.toString() ?? "";

      finalAnswer += token;

      yield token;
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
  }
}
