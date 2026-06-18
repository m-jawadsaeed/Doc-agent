import { useMutation } from "@tanstack/react-query";

import { chatService } from "../services/chat.service";

export function useRenameConversation() {
  return useMutation({
    mutationFn: ({ id, title }: { id: string; title: string }) =>
      chatService.renameConversation(id, title),
  });
}
