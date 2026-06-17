import { prisma } from "../config/prisma.js";

import { EmbeddingService } from "./embedding.service.js";

import { DocumentChunkRepository } from "../repositories/documentChunk.repository.js";

export interface RetrievalResult {
  context: string;

  sources: string[];
}

export class HybridRetrievalService {
  private readonly embeddings = new EmbeddingService();

  private readonly chunks = new DocumentChunkRepository();

  public async retrieve(
    userId: string,
    question: string,
  ): Promise<RetrievalResult> {
    const embedding = await this.embeddings.createEmbedding(question);

    const vectorResults = await this.chunks.similaritySearch(userId, embedding);

    const keywordResults = await prisma.documentChunk.findMany({
      where: {
        document: {
          userId,
        },

        content: {
          contains: question,
          mode: "insensitive",
        },
      },

      include: {
        document: true,
      },

      take: 5,
    });

    const merged = [
      ...vectorResults,

      ...keywordResults.map((chunk) => ({
        content: chunk.content,

        filename: chunk.document.filename,

        similarity: 1,
      })),
    ];

    const unique = merged.filter(
      (item, index, self) =>
        index === self.findIndex((i) => i.content === item.content),
    );

    return {
      context: unique.map((item) => item.content).join("\n\n"),

      sources: unique.map((item) => item.filename),
    };
  }
}
