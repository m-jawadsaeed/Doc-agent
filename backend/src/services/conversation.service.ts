import { MessageRepository } from "../repositories/message.repository.js";

export class ConversationService {
  private readonly messages = new MessageRepository();

  async loadHistory(conversationId: string) {
    return this.messages.getConversationMessages(conversationId);
  }
}
