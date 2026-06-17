import { MessageRole } from "@prisma/client";

import { prisma } from "../config/prisma.js";

export class MessageRepository {
  public async create(
    conversationId: string,
    role: MessageRole,
    content: string,
    tokenCount: number,
  ) {
    return prisma.message.create({
      data: {
        conversationId,
        role,
        content,
        tokenCount,
      },
    });
  }

  public async getConversationMessages(conversationId: string) {
    return prisma.message.findMany({
      where: {
        conversationId,
      },
      orderBy: {
        createdAt: "asc",
      },
    });
  }
}
