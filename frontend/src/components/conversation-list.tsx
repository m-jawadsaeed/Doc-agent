import type { Conversation } from "../types/chat.types";

interface Props {
  conversations: Conversation[];
  selected: string;
  onSelect: (id: string) => void;
}

export function ConversationList({ conversations, selected, onSelect }: Props) {
  return (
    <div className="w-80 border-r border-zinc-800 bg-[#171717] overflow-y-auto">
      <div className="p-4 text-lg font-semibold">Conversations</div>

      {conversations.map((conversation) => (
        <button
          key={conversation.id}
          onClick={() => onSelect(conversation.id)}
          className={`w-full text-left p-4 transition
          ${
            selected === conversation.id ? "bg-zinc-800" : "hover:bg-zinc-900"
          }`}
        >
          <div className="truncate">{conversation.title}</div>
        </button>
      ))}
    </div>
  );
}
