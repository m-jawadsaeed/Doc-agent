interface Citation {
  filename: string;
  similarity: number;
  excerpt: string;
}

interface Props {
  citations: Citation[];
}

export function SourcePanel({ citations }: Props) {
  return (
    <div className="space-y-3">
      {citations.map((citation) => (
        <div
          key={citation.filename}
          className="
            rounded-xl
            bg-zinc-900
            p-3
          "
        >
          <div>{citation.filename}</div>

          <div
            className="
              text-xs
              text-zinc-500
            "
          >
            {citation.excerpt}
          </div>
        </div>
      ))}
    </div>
  );
}
