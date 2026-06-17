import { encoding_for_model } from "tiktoken";

export class TokenService {
  countTokens(text: string): number {
    const encoder = encoding_for_model("gpt-4o-mini");

    const tokens = encoder.encode(text);

    encoder.free();

    return tokens.length;
  }
}
