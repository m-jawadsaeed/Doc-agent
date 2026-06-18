import ReactMarkdown from "react-markdown";

import { Copy } from "lucide-react";

import { toast } from "sonner";

interface Props {
  role: string;
  content: string;
}

export function MessageItem({ role, content }: Props) {
  const copy = async () => {
    await navigator.clipboard.writeText(content);

    toast.success("Copied");
  };

  return (
    <div
      className="
      max-w-4xl
      mx-auto
      py-6
      px-6
    "
    >
      <div className="flex justify-between">
        <div className="font-semibold">
          {role === "USER" ? "You" : "Assistant"}
        </div>

        <button onClick={copy} className="text-zinc-500">
          <Copy size={16} />
        </button>
      </div>

      <div className="prose prose-invert max-w-none mt-4">
        <ReactMarkdown>{content}</ReactMarkdown>
      </div>
    </div>
  );
}
