import { useState } from "react";

import { useAuthStore } from "../store/auth.store";

export function useStreamChat() {
  const token = useAuthStore((state) => state.accessToken);

  const [streaming, setStreaming] = useState(false);

  const [answer, setAnswer] = useState("");

  const [error, setError] = useState<string | null>(null);

  async function stream(
    conversationId: string,
    question: string,
  ): Promise<void> {
    try {
      setStreaming(true);

      setAnswer("");

      setError(null);

      const response = await fetch(
        `${import.meta.env.VITE_API_URL}/chat/stream`,
        {
          method: "POST",

          headers: {
            Authorization: `Bearer ${token}`,

            "Content-Type": "application/json",
          },

          body: JSON.stringify({
            conversationId,
            question,
          }),
        },
      );

      if (!response.ok) {
        throw new Error(`Request failed (${response.status})`);
      }

      if (!response.body) {
        throw new Error("No response body");
      }

      const reader = response.body.getReader();

      const decoder = new TextDecoder();

      while (true) {
        const { done, value } = await reader.read();

        if (done) {
          break;
        }

        const chunk = decoder.decode(value);

        const lines = chunk.split("\n");

        for (const line of lines) {
          if (line.startsWith("data:")) {
            const tokenText = line.replace("data:", "");

            setAnswer((previous) => previous + tokenText);
          }
        }
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Chat failed");
    } finally {
      setStreaming(false);
    }
  }

  return {
    answer,
    error,
    stream,
    streaming,
  };
}
