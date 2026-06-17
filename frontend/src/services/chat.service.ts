import { api } from "../api/client";

import type{
  Conversation,
  Message,
  CreateConversationResponse,
} from "../types/chat.types";

export class ChatService {
  public async getConversations(): Promise<Conversation[]> {
    const response = await api.get<Conversation[]>("/conversations");

    return response.data;
  }

  public async getMessages(conversationId: string): Promise<Message[]> {
    const response = await api.get<Message[]>(
      `/conversations/${conversationId}/messages`,
    );

    return response.data;
  }

  public async createConversation(): Promise<CreateConversationResponse> {
    const response =
      await api.post<CreateConversationResponse>("/conversations");

    return response.data;
  }
}

export const chatService = new ChatService();
