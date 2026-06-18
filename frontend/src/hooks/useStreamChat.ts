import { useRef, useState } from "react";

import { api } from "../api/client";

export function useStreamChat() {
  const [answer, setAnswer] = useState("");

  const [streaming, setStreaming] = useState(false);

  const controllerRef =
    useRef<AbortController | null>(null);

  async function stream(
    conversationId: string,
    question: string,
  ) {
    setAnswer("");
    setStreaming(true);

    const controller =
      new AbortController();

    controllerRef.current =
      controller;

    try {
      const response =
        await fetch(
          `${import.meta.env.VITE_API_URL}/chat/stream`,
          {
            method: "POST",

            headers: {
              "Content-Type":
                "application/json",

              Authorization: `Bearer ${
                localStorage.getItem(
                  "accessToken",
                ) ?? ""
              }`,
            },

            body: JSON.stringify({
              conversationId,
              question,
            }),

            signal:
              controller.signal,
          },
        );

      if (!response.body) {
        return;
      }

      const reader =
        response.body.getReader();

      const decoder =
        new TextDecoder();

      while (true) {
        const {
          done,
          value,
        } =
          await reader.read();

        if (done) {
          break;
        }

        const chunk =
          decoder.decode(value);

        const tokens =
          chunk
            .split("data:")
            .map((item) =>
              item.trim(),
            )
            .filter(Boolean);

        for (const token of tokens) {
          setAnswer(
            (prev) =>
              prev + token,
          );
        }
      }
    } catch {
      //
    } finally {
      setStreaming(false);
    }
  }

  function stop() {
    controllerRef.current?.abort();
    setStreaming(false);
  }

  async function regenerate(
    conversationId: string,
  ) {
    setAnswer("");
    setStreaming(true);

    try {
      const response =
        await api.post(
          "/chat/regenerate",
          {
            conversationId,
          },
        );

      setAnswer(response.data.answer);
    } finally {
      setStreaming(false);
    }
  }

  return {
    answer,
    streaming,
    stream,
    stop,
    regenerate,
  };
}
