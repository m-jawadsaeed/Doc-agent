import { enqueueDocumentProcessing } from "../queues/document.queue.js";
import { DocumentRepository } from "../repositories/document.repository.js";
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
}
