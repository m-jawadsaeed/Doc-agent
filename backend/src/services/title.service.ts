import { ChatOpenAI } from "@langchain/openai";

const llm = new ChatOpenAI({
  model: "gpt-4o-mini",
  temperature: 0,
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
