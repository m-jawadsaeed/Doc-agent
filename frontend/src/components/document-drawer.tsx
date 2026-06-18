import { FileText, Database } from "lucide-react";

export function DocumentDrawer() {
  return (
    <aside
      className="
      w-80
      border-l
      border-zinc-800
      bg-[#171717]
      flex
      flex-col
    "
    >
      <div
        className="
        h-16
        flex
        items-center
        px-4
        border-b
        border-zinc-800
      "
      >
        <div className="font-semibold">Documents</div>
      </div>

      <div className="p-4">
        <div
          className="
          rounded-xl
          bg-zinc-900
          p-4
        "
        >
          <div className="flex gap-3">
            <Database size={20} />

            <div>
              <div className="font-medium">Knowledge Base</div>

              <div
                className="
                text-xs
                text-zinc-500
                mt-1
              "
              >
                Uploaded PDFs
              </div>
            </div>
          </div>
        </div>
      </div>

      <div
        className="
        flex-1
        overflow-y-auto
        px-4
      "
      >
        <div
          className="
          flex
          gap-3
          items-center
          rounded-xl
          bg-zinc-900
          p-3
          mb-3
        "
        >
          <FileText size={18} />

          <div>
            <div className="text-sm">No Documents Yet</div>

            <div
              className="
              text-xs
              text-zinc-500
            "
            >
              Upload PDFs to start
            </div>
          </div>
        </div>
      </div>
    </aside>
  );
}
