import { useQuery } from "@tanstack/react-query";

import { documentService } from "../services/document.service";

export function useDocumentPolling(documentId: string) {
  return useQuery({
    queryKey: ["document", documentId],

    queryFn: () => documentService.getDocument(documentId),

    refetchInterval: 5000,
  });
}
