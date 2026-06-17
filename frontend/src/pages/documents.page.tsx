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
    <div>
      <h1
        className="
        text-3xl
        mb-6
        "
      >
        Documents
      </h1>

      <DocumentUpload />

      <div
        className="
        mt-6
        grid
        gap-4
        "
      >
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