import { useState } from "react";

import { useAuthStore } from "../store/auth.store";

export function useStreamChat() {
  const token = useAuthStore((state) => state.accessToken);

  const [streaming, setStreaming] = useState(false);

  const [answer, setAnswer] = useState("");

  async function stream(
    conversationId: string,
    question: string,
  ): Promise<void> {
    setStreaming(true);

    setAnswer("");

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

    if (!response.body) {
      return;
    }

    const reader = response.body.getReader();

    const decoder = new TextDecoder();

    while (true) {
      const result = await reader.read();

      if (result.done) {
        break;
      }

      const chunk = decoder.decode(result.value);

      const lines = chunk.split("\n");

      for (const line of lines) {
        if (line.startsWith("data:")) {
          const tokenText = line.replace("data:", "");

          setAnswer((previous) => previous + tokenText);
        }
      }
    }

    setStreaming(false);
  }

  return {
    answer,
    stream,
    streaming,
  };
}
