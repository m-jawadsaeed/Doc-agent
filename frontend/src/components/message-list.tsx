import type { Message } from "../types/chat.types";
import { AutoScroll } from "./auto-scroll";

interface Props {
  messages: Message[];
  streamedAnswer: string;
}

export function MessageList({ messages, streamedAnswer }: Props) {
  return (
    <AutoScroll>
      <div className="h-full overflow-y-auto">
        <div className="max-w-4xl mx-auto py-8">
          {messages.map((message) => {
            const isUser = message.role.toLowerCase() === "user";

            return (
              <div
                key={message.id}
                className={`px-6 py-8 ${!isUser ? "bg-[#1b1b1b]" : ""}`}
              >
                <div className="max-w-3xl mx-auto">
                  <div className={isUser ? "text-white" : "text-zinc-200"}>
                    {message.content}
                  </div>
                </div>
              </div>
            );
          })}

          {streamedAnswer && (
            <div className="px-6 py-8 bg-[#1b1b1b]">
              <div className="max-w-3xl mx-auto">{streamedAnswer}</div>
            </div>
          )}
        </div>
      </div>
    </AutoScroll>
  );
}
