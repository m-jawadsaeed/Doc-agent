import { prisma } from "../config/prisma.js";

export class AnalyticsService {
  public async getDashboard(userId: string) {
    const [documents, conversations, messages, tokenUsage, readyDocuments] =
      await Promise.all([
        prisma.document.count({
          where: {
            userId,
          },
        }),

        prisma.conversation.count({
          where: {
            userId,
          },
        }),

        prisma.message.count({
          where: {
            conversation: {
              userId,
            },
          },
        }),

        prisma.message.aggregate({
          _sum: {
            tokenCount: true,
          },

          where: {
            conversation: {
              userId,
            },
          },
        }),

        prisma.document.count({
          where: {
            userId,

            status: "READY",
          },
        }),
      ]);

    return {
      documents,
      readyDocuments,
      conversations,
      messages,
      tokenUsage: tokenUsage._sum.tokenCount ?? 0,
    };
  }
}
