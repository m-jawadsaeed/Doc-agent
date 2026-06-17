import { prisma } from "../config/prisma.js";

export class ToolExecutionRepository {
  public async create(
    conversationId: string,
    toolName: string,
    input: unknown,
    output: unknown,
  ) {
    return prisma.toolExecution.create({
      data: {
        conversationId,
        toolName,
        input: input as object,
        output: output as object,
      },
    });
  }
}
