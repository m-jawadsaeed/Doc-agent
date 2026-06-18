import type { Message } from "../types/chat.types";

import { MessageList } from "./message-list";
import { ChatInput } from "./chat-input";
import { TypingIndicator } from "./typing-indicator";
import { DocumentUpload } from "./document-upload";
interface Props {
  messages: Message[];
  answer: string;
  loading: boolean;
  onSend: (question: string) => Promise<void>;
}

export function ChatWindow({
  messages,
  answer,
  loading,
  onSend,
}: Props) {
  return (
    <div className="flex-1 flex flex-col bg-[#212121]">
      <div className="flex-1 overflow-hidden">
        <MessageList
          messages={messages}
          streamedAnswer={answer}
        />
      </div>

      {loading && (
        <div className="px-6 pb-3">
          <TypingIndicator />
        </div>
      )}

      <div
        className="
        border-t
        border-zinc-800
        p-4
        bg-[#212121]
      "
      >
        <ChatInput
          disabled={loading}
          onSend={onSend}
        />
      </div>
    </div>
  );
}
