import { useMutation } from "@tanstack/react-query";

import { chatService } from "../services/chat.service";

export function useDeleteConversation() {
  return useMutation({
    mutationFn: (id: string) => chatService.deleteConversation(id),
  });
}
