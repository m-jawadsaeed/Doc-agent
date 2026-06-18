import { useEffect, useRef } from "react";

import type { Message } from "../types/chat.types";

interface Props {
  messages: Message[];
  streamedAnswer: string;
}

export function MessageList({ messages, streamedAnswer }: Props) {
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({
      behavior: "smooth",
    });
  }, [messages, streamedAnswer]);

  const empty = messages.length === 0 && !streamedAnswer;

  if (empty) {
    return (
      <div
        className="
        h-full
        flex
        flex-col
        items-center
        justify-center
      "
      >
        <h1 className="text-3xl font-semibold">AI Document Assistant</h1>

        <p className="text-zinc-500 mt-4">Ask anything about your files</p>
      </div>
    );
  }

  return (
    <div className="h-full overflow-y-auto">
      <div className="max-w-4xl mx-auto py-8">
        {messages.map((message) => (
          <div
            key={message.id}
            className={`
              px-6
              py-6

              ${message.role === "USER" ? "bg-transparent" : "bg-zinc-900/40"}
            `}
          >
            <div className="max-w-3xl mx-auto">
              <div className="font-semibold mb-2">
                {message.role === "USER" ? "You" : "Assistant"}
              </div>

              <div className="whitespace-pre-wrap leading-7">
                {message.content}
              </div>
            </div>
          </div>
        ))}

        {streamedAnswer && (
          <div className="px-6 py-6 bg-zinc-900/40">
            <div className="max-w-3xl mx-auto">
              <div className="font-semibold mb-2">Assistant</div>

              <div className="whitespace-pre-wrap leading-7">
                {streamedAnswer}
                <span className="animate-pulse">▋</span>
              </div>
            </div>
          </div>
        )}

        <div ref={bottomRef} />
      </div>
    </div>
  );
}
