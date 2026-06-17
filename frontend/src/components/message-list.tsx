import type{ Message } from "../types/chat.types";
import { AutoScroll } from "./auto-scroll";

interface Props {
  messages: Message[];
  streamedAnswer: string;
}

export function MessageList({ messages, streamedAnswer }: Props) {
  return (
    <AutoScroll>
      <div
        className="
        flex-1
        overflow-y-auto
        "
      >
        {messages.map((message) => (
          <div
            key={message.id}
            className="
            mb-4
            "
          >
            <strong>{message.role}</strong>

            <p>{message.content}</p>
          </div>
        ))}

        {streamedAnswer && (
          <div>
            <strong>ASSISTANT</strong>

            <p>{streamedAnswer}</p>
          </div>
        )}
      </div>
    </AutoScroll>
  );
}
