import { useState } from "react";

import { useUploadDocument } from "../hooks/useUploadDocument";

export function DocumentUpload() {
  const upload = useUploadDocument();

  const [file, setFile] = useState<File | null>(null);

  async function submit() {
    if (!file) {
      return;
    }

    await upload.mutateAsync(file);

    setFile(null);
  }

  return (
    <div className="border p-4 rounded">
      <input
        type="file"
        accept=".pdf"
        onChange={(event) => setFile(event.target.files?.[0] ?? null)}
      />

      <button
        onClick={submit}
        className="
        mt-4
        border
        px-4
        py-2
        rounded
        "
      >
        Upload
      </button>
    </div>
  );
}
