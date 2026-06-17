import { prisma } from "../config/prisma.js";

export class DocumentRepository {
  async create(userId: string, name: string, storagePath: string) {
    return prisma.document.create({
      data: {
        userId,
        name,
        storagePath,
        status: "PROCESSING",
      },
    });
  }

  async updateStatus(id: string, status: "READY" | "FAILED") {
    return prisma.document.update({
      where: { id },
      data: { status },
    });
  }

  async findById(id: string) {
    return prisma.document.findUnique({
      where: { id },
    });
  }
}
