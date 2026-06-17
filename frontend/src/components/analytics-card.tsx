interface Props {
  title: string;
  value: string | number;
}

export function AnalyticsCard({ title, value }: Props) {
  return (
    <div
      className="
      border
      rounded-lg
      p-5
      bg-white
      "
    >
      <p
        className="
        text-sm
        text-gray-500
        "
      >
        {title}
      </p>

      <h2
        className="
        text-3xl
        font-bold
        mt-2
        "
      >
        {value}
      </h2>
    </div>
  );
}
