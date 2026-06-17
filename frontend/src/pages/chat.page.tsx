import { useState } from "react";

import { ConversationList } from "../components/conversation-list";

import { ChatWindow } from "../components/chat-window";

import { useConversations } from "../hooks/useConversations";

import { useMessages } from "../hooks/useMessages";

import { useStreamChat } from "../hooks/useStreamChat";

export default function ChatPage() {
  const [conversationId, setConversationId] = useState("");

  const { data: conversations = [] } = useConversations();

  const { data: messages = [] } = useMessages(conversationId);

  const { answer, stream, streaming } = useStreamChat();

  return (
    <div
      className="
      flex
      h-[80vh]
      "
    >
      <ConversationList
        conversations={conversations}
        selected={conversationId}
        onSelect={setConversationId}
      />

      <ChatWindow
        messages={messages}
        answer={answer}
        loading={streaming}
        onSend={(question) => stream(conversationId, question)}
      />
    </div>
  );
}
