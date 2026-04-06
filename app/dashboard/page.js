import StatsCard from "@/components/StatsCard";
import { getHouseStats } from "@/lib/helpers";

export const metadata = { title: "Dashboard" };

export default async function DashboardPage() {
    await new Promise(resolve => setTimeout(resolve, 1000))
    const stats = getHouseStats()

    return (
        <div>
            <h1 className="text-3xl font-bold mb-6 text-gray-900">Overview</h1>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <StatsCard
                    title="Total Listings"
                    value={stats.total}
                    subtitle="properties on platform"
                    color="emerald"
                />
                <StatsCard
                    title="Available Now"
                    value={stats.available}
                    subtitle="ready to rent"
                    color="green"
                />
                <StatsCard
                    title="Avg. Price / Month"
                    value={`$${stats.avgPrice}`}
                    subtitle="across all listings"
                    color="blue"
                />
            </div>
        </div>
    )
}