import fs from "fs/promises";

import { enqueueDocumentProcessing } from "../queues/document.queue.js";

import { DocumentRepository } from "../repositories/document.repository.js";

export class DocumentService {
  private readonly documents = new DocumentRepository();

  public async uploadDocument(
    userId: string,
    filename: string,
    storagePath: string,
  ) {
    const document = await this.documents.create(userId, filename, "");

    await enqueueDocumentProcessing(document.id, storagePath);

    return document;
  }

  public async getDocument(documentId: string) {
    return this.documents.findById(documentId);
  }

  public async deleteDocument(id: string, userId: string) {
    return this.documents.delete(id, userId);
  }

  public async removeTempFile(path: string) {
    try {
      await fs.unlink(path);
    } catch {}
  }
}
