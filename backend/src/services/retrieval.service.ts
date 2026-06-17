import { HybridRetrievalService } from "./hybrid-retrieval.service.js";

export interface Citation {
  filename: string;
  similarity: number;
  excerpt: string;
}

export interface RetrievalResult {
  context: string;
  citations: Citation[];
}

export class RetrievalService {
  private readonly hybrid = new HybridRetrievalService();

  public async retrieve(
    userId: string,
    question: string,
  ): Promise<RetrievalResult> {
    const result = await this.hybrid.retrieve(userId, question);

    const vectorContext = result.vectorResults.map((item) => item.content);

    const keywordContext = result.keywordResults.map((item) => item.content);

    const merged = [...vectorContext, ...keywordContext];

    const uniqueContext = [...new Set(merged)];

    const citations = result.vectorResults.map((item) => ({
      filename: item.filename,
      similarity: item.similarity,
      excerpt:
        item.content.length > 300 ? item.content.slice(0, 300) : item.content,
    }));

    return {
      context: uniqueContext.join("\n\n"),

      citations,
    };
  }
}
