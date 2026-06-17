import { DocumentUpload } from "../components/document-upload";
import { DocumentCard } from "../components/document-card";

import { useDocuments } from "../hooks/useDocuments";
import { useDeleteDocument } from "../hooks/useDeleteDocument";

export default function DocumentsPage() {
  const { data, isLoading } = useDocuments();

  const remove = useDeleteDocument();

  if (isLoading) {
    return <div>Loading...</div>;
  }

  return (
    <div className="h-full overflow-y-auto p-8">
      <div className="mb-8">
        <h1 className="text-4xl font-bold">Documents</h1>

        <p className="text-zinc-400 mt-2">Manage uploaded files</p>
      </div>

      <DocumentUpload />

      <div className="grid gap-4 mt-8">
        {data?.map((document) => (
          <DocumentCard
            key={document.id}
            document={document}
            onDelete={(id) => remove.mutate(id)}
          />
        ))}
      </div>
    </div>
  );
}
