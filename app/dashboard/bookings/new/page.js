'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import BookingForm from '@/components/BookingForm'

export default function NewBookingPage() {
    const router = useRouter()
    const [error, setError] = useState('')
    const [submitting, setSubmitting] = useState(false)

    const handleSubmit = async (data) => {
        setSubmitting(true)
        setError('')
        const res = await fetch('/api/bookings', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data),
        })
        const body = await res.json().catch(() => ({}))
        setSubmitting(false)
        if (!res.ok) {
            setError(body.errors?.join(', ') || body.error || 'Failed to create booking')
            return
        }
        router.push(`/dashboard/bookings/${body._id}`)
        router.refresh()
    }

    return (
        <div className="max-w-2xl">
            <h1 className="text-3xl font-bold text-gray-900 mb-6">New Booking</h1>
            <BookingForm
                onSubmit={handleSubmit}
                isSubmitting={submitting}
                error={error}
            />
        </div>
    )
}