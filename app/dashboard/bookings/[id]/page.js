import { notFound, redirect } from 'next/navigation'
import Link from 'next/link'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import dbConnect from '@/lib/db'
import Booking from '@/lib/models/Booking'
import BookingItem from '@/lib/models/BookingItem'
import House from '@/lib/models/House'
import User from '@/lib/models/User'
import BookingStatusBadge from '@/components/BookingStatusBadge'
import BookingActions from '@/components/BookingActions'

// Register models for populate()
void [House, User, BookingItem]

export default async function BookingDetailsPage({ params }) {
    const session = await getServerSession(authOptions)
    if (!session) redirect('/auth/login')

    const { id } = await params
    await dbConnect()

    let booking
    try {
        booking = await Booking.findById(id)
            .populate({ path: 'user', select: 'name email role' })
            .populate({
                path: 'items',
                populate: {
                    path: 'house',
                    select: 'title type address price description',
                },
            })
            .lean({ virtuals: true })
    } catch {
        notFound()
    }
    if (!booking) notFound()

    const isAdmin = session.user.role === 'admin'
    const isOwner = booking.user?._id?.toString() === session.user.id

    if (!isAdmin && !isOwner) {
        return (
            <div className="bg-red-50 border border-red-200 text-red-700 px-6 py-4 rounded">
                You don&apos;t have access to this booking.
            </div>
        )
    }

    const serialized = JSON.parse(JSON.stringify(booking))
    const items = serialized.items || []

    return (
        <div className="max-w-3xl">
            <div className="mb-4">
                <Link
                    href="/dashboard/bookings"
                    className="text-emerald-700 hover:underline text-sm"
                >
                    ← Back to Bookings
                </Link>
            </div>

            <div className="flex justify-between items-start mb-6">
                <h1 className="text-3xl font-bold text-gray-900">
                    Booking #{serialized._id.slice(-6)}
                </h1>
                <BookingStatusBadge status={serialized.status} />
            </div>

            <div className="bg-white rounded-lg shadow p-6 space-y-4 mb-6">
                <InfoRow label="Created">
                    {new Date(serialized.createdAt).toLocaleString('en-GB')}
                </InfoRow>
                <InfoRow label="Tenant">
                    {serialized.user ? (
                        <>
                            <span className="font-medium">{serialized.user.name}</span>
                            <span className="text-gray-500 text-sm ml-2">
                                ({serialized.user.email})
                            </span>
                        </>
                    ) : (
                        <span className="italic text-gray-400">—</span>
                    )}
                </InfoRow>
                {serialized.notes && (
                    <InfoRow label="Notes">
                        <span className="italic">&ldquo;{serialized.notes}&rdquo;</span>
                    </InfoRow>
                )}
            </div>

            <h2 className="text-xl font-bold text-gray-900 mb-4">Booked Properties</h2>
            <div className="bg-white rounded-lg shadow overflow-hidden mb-6">
                <table className="w-full">
                    <thead className="bg-gray-50">
                        <tr>
                            <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Property</th>
                            <th className="px-4 py-3 text-right text-xs font-medium text-gray-500 uppercase">Price/mo</th>
                            <th className="px-4 py-3 text-right text-xs font-medium text-gray-500 uppercase">Months</th>
                            <th className="px-4 py-3 text-right text-xs font-medium text-gray-500 uppercase">Subtotal</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200">
                        {items.length === 0 ? (
                            <tr>
                                <td colSpan={4} className="px-4 py-6 text-center text-gray-400 italic">
                                    No properties
                                </td>
                            </tr>
                        ) : (
                            items.map((it) => {
                                const subtotal = it.priceAtBooking * it.months
                                return (
                                    <tr key={it._id}>
                                        <td className="px-4 py-3">
                                            {it.house ? (
                                                <div>
                                                    <div className="font-medium text-gray-900">
                                                        🏡 {it.house.title}
                                                    </div>
                                                    <div className="text-xs text-gray-500">
                                                        {it.house.type} · {it.house.address}
                                                    </div>
                                                </div>
                                            ) : (
                                                <span className="text-gray-400 italic">
                                                    (property deleted)
                                                </span>
                                            )}
                                        </td>
                                        <td className="px-4 py-3 text-right text-gray-700">
                                            ${it.priceAtBooking}
                                        </td>
                                        <td className="px-4 py-3 text-right text-gray-700">
                                            {it.months}
                                        </td>
                                        <td className="px-4 py-3 text-right font-medium text-gray-900">
                                            ${subtotal}
                                        </td>
                                    </tr>
                                )
                            })
                        )}
                    </tbody>
                    <tfoot className="bg-gray-50">
                        <tr>
                            <td colSpan={3} className="px-4 py-3 text-right font-bold text-gray-700">
                                Total:
                            </td>
                            <td className="px-4 py-3 text-right text-xl font-bold text-emerald-700">
                                ${serialized.totalCost}
                            </td>
                        </tr>
                    </tfoot>
                </table>
            </div>

            <BookingActions
                booking={serialized}
                role={session.user.role}
                currentUserId={session.user.id}
            />
        </div>
    )
}

function InfoRow({ label, children }) {
    return (
        <div className="flex gap-4 border-b pb-3 last:border-0 last:pb-0">
            <div className="w-28 text-sm font-medium text-gray-500 flex-shrink-0">
                {label}
            </div>
            <div className="flex-1 text-gray-900">{children}</div>
        </div>
    )
}