import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import StatsCard from '@/components/StatsCard'
import { getHouseStats, getBookingStats } from '@/lib/helpers'

export const metadata = { title: 'Dashboard | RentHome' }

export default async function DashboardPage() {
    const session = await getServerSession(authOptions)
    const isAdmin = session?.user?.role === 'admin'

    // Only fetch booking stats for admin — no unnecessary DB queries for users
    const [houseStats, bookingStats] = await Promise.all([
        getHouseStats(),
        isAdmin ? getBookingStats() : Promise.resolve(null),
    ])

    return (
        <div>
            <h1 className="text-3xl font-bold mb-6 text-gray-900">Overview</h1>

            {/* Properties section — visible to everyone */}
            <h2 className="text-xl font-semibold text-gray-700 mb-3">Properties</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <StatsCard
                    title="Total Listings"
                    value={houseStats.total}
                    subtitle="properties on platform"
                    color="emerald"
                />
                <StatsCard
                    title="Available Now"
                    value={houseStats.available}
                    subtitle="ready to rent"
                    color="green"
                />
                <StatsCard
                    title="Avg. Price / Month"
                    value={`$${houseStats.avgPrice}`}
                    subtitle="across all listings"
                    color="blue"
                />
            </div>

            {/* Bookings section — admin only */}
            {isAdmin && bookingStats && (
                <>
                    <h2 className="text-xl font-semibold text-gray-700 mt-8 mb-3">
                        Bookings
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        <StatsCard
                            title="Total Bookings"
                            value={bookingStats.total}
                            color="emerald"
                        />
                        <StatsCard
                            title="Pending"
                            value={bookingStats.pending}
                            color="red"
                        />
                        <StatsCard
                            title="Completed"
                            value={bookingStats.completed}
                            color="green"
                        />
                    </div>
                </>
            )}
        </div>
    )
}