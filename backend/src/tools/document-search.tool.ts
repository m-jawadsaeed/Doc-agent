import { tool }
from "@langchain/core/tools";

import { z } from "zod";

import { RetrievalService }
from "../services/retrieval.service.js";

const retrieval =
  new RetrievalService();

export const documentSearchTool =
  tool(
    async ({
      userId,
      question,
    }) => {

      const context =
        await retrieval.retrieve(
          userId,
          question,
        );

      return context;
    },
    {
      name: "document_search",

      description:
        "Search uploaded user documents",

      schema: z.object({
        userId: z.string(),

        question: z.string(),
      }),
    },
  );
