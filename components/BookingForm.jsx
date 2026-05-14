'use client'
import { useEffect, useMemo, useState } from 'react'
import { useForm, useFieldArray } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { useRouter } from 'next/navigation'
import { useSession } from 'next-auth/react'
import { toast } from 'sonner'
import Link from 'next/link'

import { createBookingSchema } from '@/lib/validations/booking'
import FormField from '@/components/forms/FormField'

export default function BookingForm() {
    const router = useRouter()
    const { data: session } = useSession()
    const isAdmin = session?.user?.role === 'admin'

    const [houses, setHouses] = useState([])
    const [users, setUsers] = useState([])
    const [loadingHouses, setLoadingHouses] = useState(true)

    const {
        register,
        control,
        handleSubmit,
        watch,
        setValue,
        formState: { errors, isSubmitting },
    } = useForm({
        resolver: zodResolver(createBookingSchema),
        // shouldUnregister: true ensures that the "user" field,
        // which is only rendered for admins, is excluded from
        // form data (and zod validation) for regular users.
        shouldUnregister: true,
        defaultValues: {
            items: [{ house: '', months: 1 }],
            notes: '',
        },
    })

    const { fields, append, remove } = useFieldArray({
        control,
        name: 'items',
    })

    // Load available houses
    useEffect(() => {
        fetch('/api/houses?available=true')
            .then((res) => res.json())
            .then((data) => {
                setHouses(Array.isArray(data) ? data : [])
                setLoadingHouses(false)
            })
            .catch(() => setLoadingHouses(false))
    }, [])

    // Admin: load user list for the "book on behalf of" dropdown
    useEffect(() => {
        if (!isAdmin) return
        fetch('/api/users')
            .then((res) => res.json())
            .then((data) => { if (Array.isArray(data)) setUsers(data) })
            .catch(() => { })
    }, [isAdmin])

    // Default: admin books for themselves
    useEffect(() => {
        if (isAdmin && session?.user?.id) {
            setValue('user', session.user.id)
        }
    }, [isAdmin, session?.user?.id, setValue])

    // Build lookup map for live total calculation
    const housesById = useMemo(() => {
        const map = new Map()
        houses.forEach((h) => map.set(h.id || h._id, h))
        return map
    }, [houses])

    const watchedItems = watch('items')
    const totalCost = useMemo(() => {
        return (watchedItems || []).reduce((sum, item) => {
            const house = housesById.get(item?.house)
            if (!house) return sum
            return sum + house.price * Number(item?.months || 0)
        }, 0)
    }, [watchedItems, housesById])

    const onSubmit = async (data) => {
        // For non-admin users, strip user field (server uses session anyway)
        const payload = isAdmin && data.user
            ? data
            : { ...data, user: undefined }
        try {
            const res = await fetch('/api/bookings', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload),
            })
            const body = await res.json().catch(() => ({}))
            if (!res.ok) {
                throw new Error(
                    body.errors?.join(', ') || body.error || 'Failed to create booking'
                )
            }
            toast.success('Booking created successfully')
            router.push(`/dashboard/bookings/${body._id}`)
            router.refresh()
        } catch (e) {
            toast.error(e.message)
        }
    }

    if (loadingHouses) {
        return (
            <div className="bg-white rounded-lg shadow p-8 text-gray-500">
                Loading available properties...
            </div>
        )
    }

    if (houses.length === 0) {
        return (
            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-6 text-yellow-800">
                No available properties at the moment.
            </div>
        )
    }

    return (
        <form
            onSubmit={handleSubmit(onSubmit)}
            className="space-y-6 bg-white p-6 rounded-lg shadow"
        >
            {/* Admin only: select booking owner */}
            {isAdmin && (
                <FormField
                    label="Book on behalf of"
                    required
                    error={errors.user?.message}
                >
                    <select
                        {...register('user')}
                        className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:border-emerald-500"
                    >
                        <option value="">Select user...</option>
                        {users.map((u) => (
                            <option key={u._id} value={u._id}>
                                {u.name} ({u.email}){u.role === 'admin' ? ' — admin' : ''}
                            </option>
                        ))}
                    </select>
                </FormField>
            )}

            {/* Properties (items) */}
            <div>
                <div className="flex justify-between items-center mb-3">
                    <label className="block text-gray-700 font-semibold">
                        Properties *
                    </label>
                    <button
                        type="button"
                        onClick={() => append({ house: '', months: 1 })}
                        className="text-emerald-700 hover:underline text-sm font-medium"
                    >
                        + Add property
                    </button>
                </div>

                {errors.items?.root && (
                    <p className="text-sm text-red-600 mb-2">
                        {errors.items.root.message}
                    </p>
                )}

                <div className="space-y-3">
                    {fields.map((field, index) => {
                        const itemErrors = errors.items?.[index]
                        const watchedHouse = watchedItems?.[index]?.house
                        const house = housesById.get(watchedHouse)
                        const subtotal = house
                            ? house.price * Number(watchedItems?.[index]?.months || 0)
                            : 0

                        return (
                            <div
                                key={field.id}   // ← MUST be field.id, NOT index
                                className="flex gap-3 items-start bg-gray-50 p-3 rounded border"
                            >
                                {/* House select */}
                                <div className="flex-1">
                                    <select
                                        {...register(`items.${index}.house`)}
                                        className={`w-full px-3 py-2 border rounded focus:outline-none focus:border-emerald-500 ${itemErrors?.house ? 'border-red-500' : 'border-gray-300'
                                            }`}
                                    >
                                        <option value="">Select property...</option>
                                        {houses.map((h) => (
                                            <option
                                                key={h.id || h._id}
                                                value={h.id || h._id}
                                            >
                                                {h.title} — ${h.price}/mo ({h.type})
                                            </option>
                                        ))}
                                    </select>
                                    {itemErrors?.house && (
                                        <p className="text-xs text-red-600 mt-1">
                                            {itemErrors.house.message}
                                        </p>
                                    )}
                                </div>

                                {/* Months input */}
                                <div className="w-28">
                                    <input
                                        type="number"
                                        min={1}
                                        max={24}
                                        placeholder="months"
                                        {...register(`items.${index}.months`, {
                                            valueAsNumber: true,
                                        })}
                                        className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:border-emerald-500"
                                    />
                                    {itemErrors?.months && (
                                        <p className="text-xs text-red-600 mt-1">
                                            {itemErrors.months.message}
                                        </p>
                                    )}
                                </div>

                                {/* Subtotal */}
                                <div className="w-20 text-right pt-2 text-sm text-gray-700">
                                    {subtotal ? `$${subtotal}` : '—'}
                                </div>

                                {/* Remove */}
                                <button
                                    type="button"
                                    onClick={() => remove(index)}
                                    disabled={fields.length === 1}
                                    className="text-red-500 hover:text-red-700 disabled:text-gray-300 text-lg px-2"
                                    title="Remove"
                                >
                                    ×
                                </button>
                            </div>
                        )
                    })}
                </div>
                <p className="text-xs text-gray-500 mt-2">
                    Enter number of months (1–24) for each property.
                </p>
            </div>

            {/* Notes */}
            <FormField label="Notes" error={errors.notes?.message}>
                <textarea
                    rows="3"
                    maxLength={300}
                    {...register('notes')}
                    placeholder="e.g. Need parking, pet friendly..."
                    className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:border-emerald-500"
                />
            </FormField>

            {/* Live total */}
            {totalCost > 0 && (
                <div className="bg-emerald-50 border border-emerald-200 px-4 py-3 rounded">
                    <p className="text-gray-700">
                        <strong>Total cost:</strong>{' '}
                        <span className="text-xl font-bold text-emerald-700">
                            ${totalCost}
                        </span>
                        <span className="text-sm text-gray-500 ml-2">
                            ({fields.length}{' '}
                            {fields.length === 1 ? 'property' : 'properties'})
                        </span>
                    </p>
                </div>
            )}

            <div className="flex gap-4">
                <button
                    type="submit"
                    disabled={isSubmitting}
                    className="bg-emerald-700 text-white px-6 py-3 rounded hover:bg-emerald-800 font-semibold disabled:opacity-50"
                >
                    {isSubmitting ? 'Creating...' : 'Create Booking'}
                </button>
                <Link
                    href="/dashboard/bookings"
                    className="bg-gray-200 text-gray-700 px-6 py-3 rounded hover:bg-gray-300 font-semibold inline-block"
                >
                    Cancel
                </Link>
            </div>
        </form>
    )
}