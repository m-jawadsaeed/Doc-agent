import fs from "fs/promises";

import { enqueueDocumentProcessing } from "../queues/document.queue.js";

import { DocumentRepository } from "../repositories/document.repository.js";

import { prisma } from "../config/prisma.js";

export class DocumentService {
  private readonly documents = new DocumentRepository();

  public async uploadDocument(
    userId: string,
    filename: string,
    storagePath: string,
  ) {
    const document = await this.documents.create(userId, filename, storagePath);

    await enqueueDocumentProcessing(document.id);

    return document;
  }

  public async getDocument(documentId: string) {
    return this.documents.findById(documentId);
  }

  public async getUserDocuments(userId: string) {
    return prisma.document.findMany({
      where: {
        userId,
      },

      orderBy: {
        createdAt: "desc",
      },
    });
  }

  public async deleteDocument(documentId: string, userId: string) {
    const document = await prisma.document.findFirst({
      where: {
        id: documentId,
        userId,
      },
    });

    if (!document) {
      throw new Error("Document not found");
    }

    try {
      await fs.unlink(document.storagePath);
    } catch {
      console.log("Physical file already removed");
    }

    await prisma.document.delete({
      where: {
        id: documentId,
      },
    });

    return true;
  }
}
