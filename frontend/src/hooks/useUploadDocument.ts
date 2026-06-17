import { useMutation, useQueryClient } from "@tanstack/react-query";

import { documentService } from "../services/document.service";

export function useUploadDocument() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: documentService.uploadDocument,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["documents"],
      });
    },
  });
}
