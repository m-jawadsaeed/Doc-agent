import { EmbeddingService } from "./embedding.service.js";

import { DocumentChunkRepository } from "../repositories/documentChunk.repository.js";

export interface RetrievalResult {
  context: string;
  sources: string[];
}

export class RetrievalService {
  private readonly embeddings = new EmbeddingService();

  private readonly chunks = new DocumentChunkRepository();

  public async retrieve(
    userId: string,
    question: string,
  ): Promise<RetrievalResult> {
    const embedding = await this.embeddings.createEmbedding(question);

    const chunks = await this.chunks.similaritySearch(userId, embedding);

    const context = chunks.map((chunk) => chunk.content).join("\n\n");

    const sources = [...new Set(chunks.map((chunk) => chunk.filename))];

    return {
      context,
      sources,
    };
  }
}
