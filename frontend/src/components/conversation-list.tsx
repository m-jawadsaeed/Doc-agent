import type{ Conversation } from "../types/chat.types";

interface Props {
  conversations: Conversation[];

  selected: string;

  onSelect: (id: string) => void;
}

export function ConversationList({ conversations, selected, onSelect }: Props) {
  return (
    <div
      className="
      w-72
      border-r
      "
    >
      {conversations.map((conversation) => (
        <button
          key={conversation.id}
          onClick={() => onSelect(conversation.id)}
          className={`
            block
            w-full
            text-left
            p-4
            ${selected === conversation.id ? "bg-gray-100" : ""}
          `}
        >
          {conversation.title}
        </button>
      ))}
    </div>
  );
}
