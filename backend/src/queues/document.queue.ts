import { Queue, JobsOptions, QueueEvents } from "bullmq";
import { bullmqConnection } from "../config/bullmq.js";
import { logger } from "../utils/logger.js";
export interface DocumentProcessingJob {
  documentId: string;
}
export const documentQueue = new Queue<DocumentProcessingJob>(
  "document-processing",
  { connection: bullmqConnection },
);
export const documentQueueEvents = new QueueEvents("document-processing", {
  connection: bullmqConnection,
});
documentQueueEvents.on("completed", ({ jobId }) => {
  logger.info(`Document job completed: ${jobId}`);
});
documentQueueEvents.on("failed", ({ jobId, failedReason }) => {
  logger.error(`Document job failed: ${jobId} - ${failedReason}`);
});
export const documentJobOptions: JobsOptions = {
  attempts: 5,
  backoff: { type: "exponential", delay: 3000 },
  removeOnComplete: 100,
  removeOnFail: 100,
};
export async function enqueueDocumentProcessing(
  documentId: string,
): Promise<void> {
  await documentQueue.add(
    "process-document",
    { documentId },
    documentJobOptions,
  );
}
