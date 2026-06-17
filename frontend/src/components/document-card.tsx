import type{ Document } from "../types/document.types";

interface Props {
  document: Document;

  onDelete: (id: string) => void;
}

export function DocumentCard({ document, onDelete }: Props) {
  return (
    <div
      className="
      border
      rounded
      p-4
      "
    >
      <h3>{document.name}</h3>

      <p>Status: {document.status}</p>

      <button onClick={() => onDelete(document.id)}>Delete</button>
    </div>
  );
}
