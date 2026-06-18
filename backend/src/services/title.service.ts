import { ChatGroq } from "@langchain/groq";
import { env } from "../config/env.js";

const llm = new ChatGroq({
  apiKey: env.GROQ_API_KEY,
  model: "llama-3.3-70b-versatile",
});

export class TitleService {
  async generateTitle(question: string): Promise<string> {
    const result = await llm.invoke(
      `
Generate a short
conversation title
under 6 words.

Question:
${question}
`,
    );

    return result.content.toString().trim();
  }
}
