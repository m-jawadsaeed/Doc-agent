import { prisma } from "../config/prisma.js";

export interface SimilarChunk {
  id: string;
  content: string;
  similarity: number;
  filename: string;
}

export class DocumentChunkRepository {
  public async similaritySearch(
    userId: string,
    embedding: number[],
    limit = 8,
  ): Promise<SimilarChunk[]> {
    const vectorLiteral = `[${embedding.join(",")}]`;

    const results = await prisma.$queryRaw<SimilarChunk[]>`

      SELECT
        dc.id,
        dc.content,
        d.filename,

        1 - (
          dc.embedding <=>
          ${vectorLiteral}::vector
        ) AS similarity

      FROM "DocumentChunk" dc

      INNER JOIN "Document" d
      ON d.id = dc."documentId"

      WHERE
        d."userId" = ${userId}

      AND
        (
          1 -
          (
            dc.embedding <=>
            ${vectorLiteral}::vector
          )
        ) > 0.65

      ORDER BY
        dc.embedding <=>
        ${vectorLiteral}::vector

      LIMIT ${limit}
      `;

    return results;
  }
}
