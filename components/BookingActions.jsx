'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { toast } from 'sonner'
import Link from 'next/link'

export default function BookingActions({ booking, role, currentUserId }) {
    const router = useRouter()
    const [loading, setLoading] = useState(false)

    const isAdmin = role === 'admin'
    const ownerId = (booking.user?._id || booking.user || '').toString()
    const isOwner = ownerId === currentUserId
    const canCancel = isOwner && booking.status === 'pending'

    const handleDelete = async () => {
        if (!confirm('Delete this booking permanently?')) return
        setLoading(true)
        try {
            const res = await fetch(`/api/bookings/${booking._id}`, {
                method: 'DELETE',
            })
            if (!res.ok) {
                const data = await res.json().catch(() => ({}))
                throw new Error(data.error || 'Failed to delete')
            }
            toast.success('Booking deleted')
            router.push('/dashboard/bookings')
            router.refresh()
        } catch (err) {
            toast.error(err.message)
        } finally {
            setLoading(false)
        }
    }

    const handleCancel = async () => {
        if (!confirm('Cancel this booking?')) return
        setLoading(true)
        try {
            const res = await fetch(`/api/bookings/${booking._id}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ status: 'cancelled' }),
            })
            if (!res.ok) {
                const data = await res.json().catch(() => ({}))
                throw new Error(data.errors?.[0] || data.error || 'Failed to cancel')
            }
            toast.success('Booking cancelled')
            router.refresh()
        } catch (err) {
            toast.error(err.message)
        } finally {
            setLoading(false)
        }
    }

    return (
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
    )
}