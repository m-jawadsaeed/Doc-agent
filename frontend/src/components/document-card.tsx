import { Trash2 } from "lucide-react";
import type { Document } from "../types/document.types";

interface Props {
  document: Document;
  onDelete: (id: string) => void;
}

export function DocumentCard({ document, onDelete }: Props) {
  return (
    <div className="bg-[#171717] border border-zinc-800 rounded-3xl p-5 flex items-center justify-between">
      <div>
        <h3 className="font-semibold text-lg">{document.name}</h3>

        <p className="text-zinc-500 mt-1">{document.status}</p>
      </div>

      <button
        onClick={() => onDelete(document.id)}
        className="p-3 rounded-xl hover:bg-red-500/10 text-red-500"
      >
        <Trash2 size={18} />
      </button>
    </div>
  );
}
