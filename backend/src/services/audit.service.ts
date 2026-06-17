import { prisma } from "../config/prisma.js";

export class AuditService {
  async create(userId: string, action: string, metadata: object) {
    return prisma.auditLog.create({
      data: {
        userId,
        action,
        metadata,
      },
    });
  }
}
