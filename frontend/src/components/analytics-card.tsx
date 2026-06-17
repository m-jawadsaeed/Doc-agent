interface Props {
  title: string;
  value: string | number;
}

export function AnalyticsCard({ title, value }: Props) {
  return (
    <div className="bg-[#171717] border border-zinc-800 rounded-3xl p-6 hover:border-zinc-700 transition">
      <p className="text-zinc-500 text-sm">{title}</p>

      <h2 className="text-4xl font-bold mt-3">{value}</h2>
    </div>
  );
}
