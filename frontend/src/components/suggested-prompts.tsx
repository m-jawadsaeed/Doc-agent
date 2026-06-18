const prompts = [
  "Summarize uploaded documents",
  "What contracts exist?",
  "Find payment clauses",
  "Show important deadlines",
];

export function SuggestedPrompts({
  onSelect,
}: {
  onSelect: (prompt: string) => void;
}) {
  return (
    <div className="flex gap-2 flex-wrap">
      {prompts.map((prompt) => (
        <button
          key={prompt}
          onClick={() => onSelect(prompt)}
          className="
          px-3
          py-2
          rounded-xl
          bg-zinc-900
        "
        >
          {prompt}
        </button>
      ))}
    </div>
  );
}
