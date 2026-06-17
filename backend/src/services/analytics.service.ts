import { prisma } from "../config/prisma.js";
export class AnalyticsService {
  public async dashboard(userId: string) {
    const [documents, conversations, messages] = await Promise.all([
      prisma.document.count({ where: { userId } }),
      prisma.conversation.count({ where: { userId } }),
      prisma.message.count({ where: { conversation: { userId } } }),
    ]);
    return { documents, conversations, messages };
  }
}
