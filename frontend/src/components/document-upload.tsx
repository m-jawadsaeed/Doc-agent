import { useDropzone } from "react-dropzone";

import axios from "axios";

import { UploadCloud } from "lucide-react";

import { useAuthStore } from "../store/auth.store";

export function DocumentUpload() {
  const token =
    useAuthStore((s) => s.accessToken);

  const { getRootProps, getInputProps } =
    useDropzone({
      accept: {
        "application/pdf": [".pdf"],
      },

      onDrop: async (files) => {
        const form = new FormData();

        form.append("file", files[0]);

        await axios.post(
          `${import.meta.env.VITE_API_URL}/documents/upload`,
          form,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          },
        );
      },
    });

  return (
    <div
      {...getRootProps()}
      className="
      border-2
      border-dashed
      border-zinc-700
      rounded-xl
      p-8
      text-center
      cursor-pointer
      hover:border-white
      transition
    "
    >
      <input {...getInputProps()} />

      <UploadCloud
        className="mx-auto mb-4"
        size={32}
      />

      <p>Drop PDF here</p>
    </div>
  );
}
