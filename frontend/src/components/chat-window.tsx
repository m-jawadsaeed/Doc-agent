import type{ Message } from "../types/chat.types";

import { MessageList } from "./message-list";
import { TypingIndicator } from "./typing-indicator";
import { ChatInput } from "./chat-input";

interface Props {
  messages: Message[];

  answer: string;

  loading: boolean;

  onSend: (question: string) => Promise<void>;
}

export function ChatWindow({ messages, answer, loading, onSend }: Props) {
  return (
    <div
      className="
      flex-1
      flex
      flex-col
      "
    >
      {loading && <TypingIndicator />}
      <MessageList messages={messages} streamedAnswer={answer} />

      <ChatInput disabled={loading} onSend={onSend} />
    </div>
  );
}
