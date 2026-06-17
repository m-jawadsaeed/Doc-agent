interface Props {
  filename: string;
  similarity: number;
  excerpt: string;
}

export function SourceCard({ filename, similarity, excerpt }: Props) {
  return (
    <div
      className="
   border
   border-zinc-800
   rounded-xl
   p-4
   mt-3
   "
    >
      {" "}
      <div className="font-medium">{filename} </div>
      <div className="text-sm text-zinc-500">
        {(similarity * 100).toFixed(1)}% match
      </div>
      <p className="mt-2 text-sm">{excerpt}</p>
    </div>
  );
}
