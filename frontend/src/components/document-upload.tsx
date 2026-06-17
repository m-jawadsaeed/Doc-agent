import { useState } from "react";
import { UploadCloud } from "lucide-react";
import { useUploadDocument } from "../hooks/useUploadDocument";

export function DocumentUpload() {
  const upload = useUploadDocument();

  const [file, setFile] = useState<File | null>(null);

  async function submit() {
    if (!file) return;

    await upload.mutateAsync(file);

    setFile(null);
  }

  return (
    <div className="bg-[#171717] border border-dashed border-zinc-700 rounded-3xl p-10 text-center">
      <UploadCloud size={48} className="mx-auto mb-4 text-zinc-400" />

      <h2 className="text-xl font-semibold">Upload PDF</h2>

      <p className="text-zinc-500 mt-2">Drag & drop or select file</p>

      <input
        type="file"
        accept=".pdf"
        className="mt-6"
        onChange={(event) => setFile(event.target.files?.[0] ?? null)}
      />

      <button
        onClick={submit}
        className="mt-6 px-6 py-3 bg-white text-black rounded-xl font-medium"
      >
        Upload Document
      </button>
    </div>
  );
}
