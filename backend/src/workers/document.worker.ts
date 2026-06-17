import fs from "node:fs/promises";

import { Worker, Job } from "bullmq";
import { PDFParse } from "pdf-parse";

import { bullmqConnection } from "../config/bullmq.js";

import { splitText } from "../utils/chunking.js";

import { EmbeddingService } from "../services/embedding.service.js";

import { DocumentRepository } from "../repositories/document.repository.js";

import { DocumentChunkRepository } from "../repositories/documentChunk.repository.js";

import { logger } from "../utils/logger.js";

interface DocumentJobData {
  documentId: string;
}

const embeddingService = new EmbeddingService();

const documentRepository = new DocumentRepository();

const chunkRepository = new DocumentChunkRepository();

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

    await parser.destroy();

    const extractedText = parsed.text;

    const chunks = await splitText(extractedText);

    const embeddings = await embeddingService.createEmbeddings(chunks);

    await chunkRepository.createMany(
      chunks.map((content, index) => ({
        documentId,

        content,

        embedding: embeddings[index],

        metadata: {
          filename: document.filename,

          chunkIndex: index,
        },
      })),
    );

    await documentRepository.updateStatus(documentId, "READY");

    await fs.unlink(document.storagePath);

    logger.info(
      {
        documentId,
        chunks: chunks.length,
      },
      "Document processed",
    );
  } catch (error) {
    await documentRepository.updateStatus(documentId, "FAILED");

    logger.error(
      {
        documentId,
        err: error,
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
