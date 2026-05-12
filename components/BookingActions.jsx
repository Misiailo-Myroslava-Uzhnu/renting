'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'

export default function BookingActions({ booking, role, currentUserId }) {
    const router = useRouter()
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState('')

    const isAdmin = role === 'admin'
    const ownerId = (booking.user?._id || booking.user || '').toString()
    const isOwner = ownerId === currentUserId
    const canCancel = isOwner && booking.status === 'pending'

    const handleDelete = async () => {
        if (!confirm('Delete this booking permanently?')) return
        setLoading(true)
        const res = await fetch(`/api/bookings/${booking._id}`, {
            method: 'DELETE',
        })
        setLoading(false)
        if (!res.ok) {
            const data = await res.json().catch(() => ({}))
            setError(data.error || 'Failed to delete')
            return
        }
        router.push('/dashboard/bookings')
        router.refresh()
    }

    const handleCancel = async () => {
        if (!confirm('Cancel this booking?')) return
        setLoading(true)
        const res = await fetch(`/api/bookings/${booking._id}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ status: 'cancelled' }),
        })
        setLoading(false)
        if (!res.ok) {
            const data = await res.json().catch(() => ({}))
            setError(data.errors?.[0] || data.error || 'Failed to cancel')
            return
        }
        router.refresh()
    }

    return (
        <div>
            {error && (
                <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-2 rounded mb-3 text-sm">
                    {error}
                </div>
            )}
            <div className="flex gap-3 flex-wrap">
                {isAdmin && (
                    <>
                        <Link
                            href={`/dashboard/bookings/${booking._id}/edit`}
                            className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 text-sm font-medium"
                        >
                            Edit
                        </Link>
                        <button
                            onClick={handleDelete}
                            disabled={loading}
                            className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700 text-sm font-medium disabled:opacity-50"
                        >
                            Delete
                        </button>
                    </>
                )}
                {!isAdmin && canCancel && (
                    <button
                        onClick={handleCancel}
                        disabled={loading}
                        className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700 text-sm font-medium disabled:opacity-50"
                    >
                        Cancel Booking
                    </button>
                )}
            </div>
        </div>
    )
}