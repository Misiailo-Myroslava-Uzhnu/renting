'use client'
import { useEffect, useState } from 'react'
import { useRouter, useParams } from 'next/navigation'
import { useSession } from 'next-auth/react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { toast } from 'sonner'
import Link from 'next/link'

import { updateBookingSchema } from '@/lib/validations/booking'
import FormField from '@/components/forms/FormField'

const STATUSES = [
    { value: 'pending', label: 'Pending' },
    { value: 'confirmed', label: 'Confirmed' },
    { value: 'in_progress', label: 'In Progress' },
    { value: 'completed', label: 'Completed' },
    { value: 'cancelled', label: 'Cancelled' },
]

export default function EditBookingPage() {
    const router = useRouter()
    const params = useParams()
    const { data: session, status: sessionStatus } = useSession()

    const [booking, setBooking] = useState(null)
    const [loading, setLoading] = useState(true)

    const {
        register,
        handleSubmit,
        reset,
        formState: { errors, isSubmitting },
    } = useForm({
        resolver: zodResolver(updateBookingSchema),
        defaultValues: { status: 'pending', notes: '' },
    })

    useEffect(() => {
        fetch(`/api/bookings/${params.id}`)
            .then((res) => res.json())
            .then((data) => {
                if (data.error) { setLoading(false); return }
                setBooking(data)
                // Populate form with existing values
                reset({ status: data.status, notes: data.notes || '' })
                setLoading(false)
            })
    }, [params.id, reset])

    if (sessionStatus === 'loading' || loading) {
        return <div className="text-gray-500">Loading...</div>
    }

    if (session?.user?.role !== 'admin') {
        return (
            <div className="bg-red-50 border border-red-200 text-red-700 px-6 py-4 rounded">
                Only administrators can edit bookings.
            </div>
        )
    }

    if (!booking) {
        return (
            <div className="bg-red-50 border border-red-200 text-red-700 px-6 py-4 rounded">
                Booking not found.
            </div>
        )
    }

    const onSubmit = async (data) => {
        try {
            const res = await fetch(`/api/bookings/${params.id}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(data),
            })
            const body = await res.json().catch(() => ({}))
            if (!res.ok) {
                throw new Error(
                    body.errors?.join(', ') || body.error || 'Failed to save'
                )
            }
            toast.success('Booking updated')
            router.push(`/dashboard/bookings/${params.id}`)
            router.refresh()
        } catch (e) {
            toast.error(e.message)
        }
    }

    const items = booking.items || []

    return (
        <div className="max-w-2xl">
            <div className="mb-4">
                <Link
                    href={`/dashboard/bookings/${params.id}`}
                    className="text-emerald-700 hover:underline text-sm"
                >
                    ← Back to Booking
                </Link>
            </div>

            <h1 className="text-3xl font-bold text-gray-900 mb-6">Edit Booking</h1>

            <form
                onSubmit={handleSubmit(onSubmit)}
                className="bg-white p-6 rounded-lg shadow space-y-5"
            >
                {/* Read-only summary */}
                <div className="text-sm text-gray-600 border-b pb-4">
                    <div>Tenant: <strong>{booking.user?.name}</strong></div>
                    <div className="mt-2">Properties (read-only):</div>
                    <ul className="mt-1 ml-4 list-disc">
                        {items.map((it) => (
                            <li key={it._id}>
                                {it.house ? `🏡 ${it.house.title}` : '(deleted)'}
                                {' '}× {it.months} mo (${it.priceAtBooking}/mo)
                            </li>
                        ))}
                    </ul>
                    <div className="mt-2">
                        Total: <strong>${booking.totalCost}</strong>
                    </div>
                </div>

                <FormField label="Status" required error={errors.status?.message}>
                    <select
                        {...register('status')}
                        className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:border-emerald-500"
                    >
                        {STATUSES.map((s) => (
                            <option key={s.value} value={s.value}>{s.label}</option>
                        ))}
                    </select>
                </FormField>

                <FormField label="Notes" error={errors.notes?.message}>
                    <textarea
                        rows="3"
                        maxLength={300}
                        {...register('notes')}
                        className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:border-emerald-500"
                    />
                </FormField>

                <div className="flex gap-4">
                    <button
                        type="submit"
                        disabled={isSubmitting}
                        className="bg-emerald-700 text-white px-6 py-3 rounded hover:bg-emerald-800 font-semibold disabled:opacity-50"
                    >
                        {isSubmitting ? 'Saving...' : 'Save Changes'}
                    </button>
                    <Link
                        href={`/dashboard/bookings/${params.id}`}
                        className="bg-gray-200 text-gray-700 px-6 py-3 rounded hover:bg-gray-300 font-semibold inline-block"
                    >
                        Cancel
                    </Link>
                </div>
            </form>
        </div>
    )
}