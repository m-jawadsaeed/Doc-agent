import fs from "node:fs/promises";

import { Worker, Job } from "bullmq";

import { PDFParse } from "pdf-parse";

import { bullmqConnection } from "../config/bullmq.js";
import { prisma } from "../config/prisma.js";

import { splitText } from "../utils/chunking.js";

import { EmbeddingService } from "../services/embedding.service.js";

import { DocumentRepository } from "../repositories/document.repository.js";

import { logger } from "../utils/logger.js";

interface DocumentJobData {
  documentId: string;
}

const embeddingService = new EmbeddingService();

const documentRepository = new DocumentRepository();

async function processDocument(job: Job<DocumentJobData>): Promise<void> {
  const { documentId } = job.data;

  const document = await documentRepository.findById(documentId);

  if (!document) {
    throw new Error(`Document ${documentId} not found`);
  }

  try {
    const buffer = await fs.readFile(document.storagePath);

    const parser = new PDFParse({
      data: buffer,
    });

    const parsed = await parser.getText();

    const extractedText = parsed.text;

    await parser.destroy();

    const chunks = await splitText(extractedText);

    for (const chunk of chunks) {
      const embedding = await embeddingService.createEmbedding(chunk);

      const vectorLiteral = `[${embedding.join(",")}]`;

      await prisma.$executeRaw`
        INSERT INTO "DocumentChunk"
        (
          id,
          "documentId",
          content,
          metadata,
          embedding
        )
        VALUES
        (
          gen_random_uuid(),
          ${documentId},
          ${chunk},
          ${JSON.stringify({})}::jsonb,
          ${vectorLiteral}::vector
        )
      `;
    }

    await documentRepository.updateStatus(documentId, "READY");

    logger.info(
      {
        documentId,
      },
      "Document processed successfully",
    );
  } catch (error: unknown) {
    await documentRepository.updateStatus(documentId, "FAILED");

    logger.error(
      {
        err: error instanceof Error ? error : new Error(String(error)),

        documentId,
      },
      "Document processing failed",
    );

    throw error;
  }
}

export const documentWorker = new Worker<DocumentJobData>(
  "document-processing",
  processDocument,
  {
    connection: bullmqConnection,

    concurrency: 5,
  },
);

documentWorker.on("completed", (job) => {
  logger.info(
    {
      jobId: job.id,
    },
    "Worker completed",
  );
});

documentWorker.on("failed", (job, error) => {
  logger.error(
    {
      err: error,
      jobId: job?.id,
    },
    "Worker failed",
  );
});
