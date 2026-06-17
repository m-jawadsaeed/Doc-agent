import { AnalyticsCard } from "../components/analytics-card";

import { useAnalytics } from "../hooks/useAnalytics";

export default function DashboardPage() {
  const { data, isLoading } = useAnalytics();

  if (isLoading) {
    return <div>Loading dashboard...</div>;
  }

  return (
    <div>
      <h1
        className="
        text-3xl
        font-bold
        mb-8
        "
      >
        Dashboard
      </h1>

      <div
        className="
        grid
        grid-cols-1
        md:grid-cols-2
        lg:grid-cols-5
        gap-4
        "
      >
        <AnalyticsCard title="Documents" value={data?.documents ?? 0} />

        <AnalyticsCard title="Conversations" value={data?.conversations ?? 0} />

        <AnalyticsCard title="Messages" value={data?.messages ?? 0} />

        <AnalyticsCard title="Tokens" value={data?.tokenUsage ?? 0} />

        <AnalyticsCard
          title="Avg Response"
          value={`${data?.averageResponseTime ?? 0} ms`}
        />
      </div>
    </div>
  );
}
