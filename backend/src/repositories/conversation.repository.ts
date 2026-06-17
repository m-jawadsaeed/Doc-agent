import { prisma } from "../config/prisma.js";

export class ConversationRepository {
  async findById(id: string) {
    return prisma.conversation.findUnique({
      where: {
        id,
      },
    });
  }

  async create(userId: string, title: string) {
    return prisma.conversation.create({
      data: {
        userId,
        title,
      },
    });
  }
}
