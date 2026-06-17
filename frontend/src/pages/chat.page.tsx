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
    <div className="h-full flex">
      <ConversationList
        conversations={conversations}
        selected={conversationId}
        onSelect={setConversationId}
      />

      <div className="flex-1">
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
