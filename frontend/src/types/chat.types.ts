export interface Citation {
  filename: string;
  similarity: number;
  excerpt: string;
}

export interface Conversation {
  id: string;

  title: string;

  createdAt: string;

  updatedAt: string;

  pinned?: boolean;
}

export interface Message {
  id: string;

  role: "USER" | "ASSISTANT";

  content: string;

  createdAt: string;

  citations?: Citation[];
}

export interface Memory {
  summary: string;
}

export interface CreateConversationResponse {
  id: string;
}
