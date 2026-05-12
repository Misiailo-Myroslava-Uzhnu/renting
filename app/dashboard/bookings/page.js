'use client'
import { useEffect, useState } from 'react'
import { useSession } from 'next-auth/react'
import Link from 'next/link'
import BookingStatusBadge from '@/components/BookingStatusBadge'

function ItemsPreview({ items }) {
    if (!items || items.length === 0) {
        return <span className="text-gray-400 italic">(no properties)</span>
    }
    const visible = items.slice(0, 2)
    const rest = items.length - visible.length
    return (
        <div className="text-sm">
            {visible.map((it, idx) => (
                <div key={it._id || idx} className="text-gray-700">
                    {it.house ? (
                        <>
                            🏡 {it.house.title}
                            <span className="text-gray-500"> × {it.months} mo</span>
                        </>
                    ) : (
                        <span className="text-gray-400 italic">(deleted) × {it.months} mo</span>
                    )}
                </div>
            ))}
            {rest > 0 && <div className="text-xs text-gray-500">and {rest} more…</div>}
        </div>
    )
}

function AdminTable({ bookings }) {
    return (
        <div className="bg-white rounded-lg shadow overflow-hidden">
            <table className="w-full">
                <thead className="bg-gray-50">
                    <tr>
                        <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Date</th>
                        <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">User</th>
                        <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Properties</th>
                        <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Total</th>
                        <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                        <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
                    </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                    {bookings.map((b) => (
                        <tr key={b._id} className="hover:bg-gray-50">
                            <td className="px-4 py-3 text-sm text-gray-600 align-top">
                                {new Date(b.createdAt).toLocaleDateString('en-GB')}
                            </td>
                            <td className="px-4 py-3 align-top">
                                {b.user ? (
                                    <div>
                                        <div className="font-medium text-gray-900">{b.user.name}</div>
                                        <div className="text-xs text-gray-500">{b.user.email}</div>
                                    </div>
                                ) : (
                                    <span className="text-gray-400 italic">—</span>
                                )}
                            </td>
                            <td className="px-4 py-3 align-top">
                                <ItemsPreview items={b.items} />
                            </td>
                            <td className="px-4 py-3 font-medium text-gray-900 align-top">
                                ${b.totalCost}
                            </td>
                            <td className="px-4 py-3 align-top">
                                <BookingStatusBadge status={b.status} />
                            </td>
                            <td className="px-4 py-3 align-top">
                                <Link
                                    href={`/dashboard/bookings/${b._id}`}
                                    className="text-emerald-700 hover:underline text-sm"
                                >
                                    View
                                </Link>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    )
}

function UserCards({ bookings }) {
    return (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {bookings.map((b) => (
                <Link
                    key={b._id}
                    href={`/dashboard/bookings/${b._id}`}
                    className="bg-white rounded-lg shadow p-5 hover:shadow-md transition"
                >
                    <div className="flex justify-between items-start mb-3">
                        <div>
                            <h3 className="font-bold text-lg text-gray-900">
                                Booking #{b._id.slice(-6)}
                            </h3>
                            <p className="text-sm text-gray-500">
                                {new Date(b.createdAt).toLocaleDateString('en-GB')}
                            </p>
                        </div>
                        <BookingStatusBadge status={b.status} />
                    </div>
                    <div className="mb-3">
                        <ItemsPreview items={b.items} />
                    </div>
                    <div className="flex justify-between text-sm text-gray-700 border-t pt-2">
                        <span>
                            {b.items?.length || 0}{' '}
                            {b.items?.length === 1 ? 'property' : 'properties'}
                        </span>
                        <span className="font-bold text-emerald-700">${b.totalCost}</span>
                    </div>
                    {b.notes && (
                        <p className="text-xs text-gray-500 mt-2 italic">
                            &ldquo;{b.notes}&rdquo;
                        </p>
                    )}
                </Link>
            ))}
        </div>
    )
}

export default function BookingsListPage() {
    const { data: session } = useSession()
    const role = session?.user?.role

    const [bookings, setBookings] = useState([])
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        fetch('/api/bookings')
            .then((res) => res.json())
            .then((data) => {
                setBookings(Array.isArray(data) ? data : [])
                setLoading(false)
            })
    }, [])

    if (loading) {
        return (
            <div>
                <div className="h-10 bg-gray-200 rounded w-48 mb-6 animate-pulse" />
                <div className="bg-white rounded-lg shadow p-8 text-center text-gray-500">
                    Loading...
                </div>
            </div>
        )
    }

    return (
        <div>
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-3xl font-bold text-gray-900">
                    {role === 'admin' ? 'All Bookings' : 'My Bookings'}
                </h1>
                <Link
                    href="/dashboard/bookings/new"
                    className="bg-emerald-700 text-white px-5 py-2 rounded hover:bg-emerald-800 transition"
                >
                    + New Booking
                </Link>
            </div>

            {bookings.length === 0 ? (
                <div className="bg-white rounded-lg shadow p-8 text-center text-gray-500">
                    No bookings yet.
                </div>
            ) : role === 'admin' ? (
                <AdminTable bookings={bookings} />
            ) : (
                <UserCards bookings={bookings} />
            )}
        </div>
    )
}