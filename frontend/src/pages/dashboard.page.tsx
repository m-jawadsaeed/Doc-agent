import { AnalyticsCard } from "../components/analytics-card";
import { useAnalytics } from "../hooks/useAnalytics";

export default function DashboardPage() {
  const { data, isLoading } = useAnalytics();

  if (isLoading) {
    return <div className="p-8">Loading Dashboard...</div>;
  }

  return (
    <div className="h-full overflow-y-auto p-8">
      <div className="mb-10">
        <h1 className="text-4xl font-bold">Dashboard</h1>

        <p className="text-zinc-400 mt-2">Overview of your AI workspace</p>
      </div>

      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-5">
        <AnalyticsCard title="Documents" value={data?.totalDocuments ?? 0} />

        <AnalyticsCard
          title="Conversations"
          value={data?.totalConversations ?? 0}
        />

        <AnalyticsCard title="Messages" value={data?.totalMessages ?? 0} />
{/* 
        <AnalyticsCard title="Tokens" value={data?.tokenUsage ?? 0} />

        <AnalyticsCard
          title="Avg Response"
          value={`${data?.averageResponseTime ?? 0} ms`}
        /> */}
      </div>
    </div>
  );
}
