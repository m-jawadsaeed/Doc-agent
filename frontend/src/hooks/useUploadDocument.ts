import { api } from "../api/client";

export function useUploadDocument() {
  async function upload(files: FileList) {
    const form = new FormData();

    Array.from(files).forEach((file) => {
      form.append("files", file);
    });

    await api.post("/documents/upload", form, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });
  }

  return {
    upload,
  };
}
