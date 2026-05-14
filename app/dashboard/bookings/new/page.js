'use client'
import BookingForm from '@/components/BookingForm'

export default function NewBookingPage() {
    return (
        <div className="max-w-2xl">
            <h1 className="text-3xl font-bold text-gray-900 mb-6">New Booking</h1>
            <BookingForm />
        </div>
    )
}