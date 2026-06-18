import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";

import { ConversationList } from "../components/conversation-list";
import { ChatWindow } from "../components/chat-window";

import { useConversations } from "../hooks/useConversations";
import { useMessages } from "../hooks/useMessages";
import { useStreamChat } from "../hooks/useStreamChat";

export default function ChatPage() {
  const [searchParams] = useSearchParams();

  const [conversationId, setConversationId] = useState("");

  const { data: conversations = [] } = useConversations();

  const { answer, stream, streaming } = useStreamChat();

  useEffect(() => {
    const id = searchParams.get("id");

    if (id) {
      setConversationId(id);
    }
  }, [searchParams]);

  const { data: messages = [] } = useMessages(conversationId);

  return (
    <div className="h-screen flex bg-[#212121] text-white">
      <ConversationList
        conversations={conversations}
        selected={conversationId}
        onSelect={setConversationId}
      />

      <div className="flex-1 flex flex-col">
        <div
          className="
          h-16
          border-b
          border-zinc-800
          flex
          items-center
          px-6
          text-lg
          font-semibold
        "
        >
          AI Document Assistant
        </div>

        <ChatWindow
          messages={messages}
          answer={answer}
          loading={streaming}
          onSend={(question) => stream(conversationId, question)}
        />
      </div>
    </div>
  );
}
