import { User, Bot } from "lucide-react";

import type { Message } from "../types/chat.types";

import { MarkdownMessage } from "./markdown-message";

interface Props {
  message: Message;
}

export function MessageItem({ message }: Props) {
  const isUser = message.role === "USER";

  return (
    <div
      className={`
        w-full
        flex
        mb-6
        ${isUser ? "justify-end" : "justify-start"}
      `}
    >
      <div
        className={`
          max-w-4xl
          flex
          gap-3
          ${isUser ? "flex-row-reverse" : ""}
        `}
      >
        <div
          className="
            w-9
            h-9
            rounded-full
            bg-zinc-800
            flex
            items-center
            justify-center
            shrink-0
          "
        >
          {isUser ? <User size={18} /> : <Bot size={18} />}
        </div>

        <div
          className={`
            rounded-2xl
            px-4
            py-3
            text-sm
            leading-7

            ${isUser ? "bg-white text-black" : "bg-zinc-900 text-white"}
          `}
        >
          <MarkdownMessage content={message.content} />
        </div>
        {message.citations?.length ? (
          <div className="mt-4 space-y-2">
            {message.citations.map((citation) => (
              <div
                key={`${citation.filename}-${citation.excerpt}`}
                className="
            rounded-lg
            border
            border-zinc-700
            p-3
            text-xs
            bg-black/20
          "
              >
                <div className="font-medium">{citation.filename}</div>

                <div className="text-zinc-400 mt-1">{citation.excerpt}</div>
              </div>
            ))}
          </div>
        ) : null}
      </div>
    </div>
  );
}
