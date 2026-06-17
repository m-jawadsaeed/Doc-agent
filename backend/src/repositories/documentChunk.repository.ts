import { prisma } from "../config/prisma.js";
export interface CreateChunkInput {
  documentId: string;
  content: string;
  embedding: number[];
  metadata: Record<string, unknown>;
}
export interface SimilarChunk {
  id: string;
  content: string;
  similarity: number;
}
export class DocumentChunkRepository {
  public async createChunk(data: CreateChunkInput): Promise<void> {
    const vectorLiteral = `[${data.embedding.join(",")}]`;
    await prisma.$executeRaw` INSERT INTO "DocumentChunk" ( id, "documentId", content, metadata, embedding ) VALUES ( gen_random_uuid(), ${data.documentId}, ${data.content}, ${JSON.stringify(data.metadata)}::jsonb, ${vectorLiteral}::vector ) `;
  }
  public async similaritySearch(
    embedding: number[],
    limit = 5,
  ): Promise<SimilarChunk[]> {
    const vectorLiteral = `[${embedding.join(",")}]`;
    const results = await prisma.$queryRaw<
      SimilarChunk[]
    >` SELECT id, content, 1 - ( embedding <=> ${vectorLiteral}::vector ) AS similarity FROM "DocumentChunk" ORDER BY embedding <=> ${vectorLiteral}::vector LIMIT ${limit} `;
    return results;
  }
}
