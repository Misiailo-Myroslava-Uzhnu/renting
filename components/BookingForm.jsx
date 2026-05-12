'use client'
import { useEffect, useState, useMemo } from 'react'
import { useSession } from 'next-auth/react'
import Link from 'next/link'

const emptyItem = () => ({ house: '', months: 1 })

export default function BookingForm({ onSubmit, isSubmitting, error }) {
    const { data: session } = useSession()
    const isAdmin = session?.user?.role === 'admin'

    const [houses, setHouses] = useState([])
    const [items, setItems] = useState([emptyItem()])
    const [notes, setNotes] = useState('')
    const [loadingHouses, setLoadingHouses] = useState(true)

    // Admin-only: pick a user to book on behalf of
    const [users, setUsers] = useState([])
    const [userId, setUserId] = useState('')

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

    // Load users list (admin only)
    useEffect(() => {
        if (!isAdmin) return
        fetch('/api/users')
            .then((res) => res.json())
            .then((data) => { if (Array.isArray(data)) setUsers(data) })
            .catch(() => { })
    }, [isAdmin])

    // Default admin user to themselves
    useEffect(() => {
        if (isAdmin && session?.user?.id && !userId) {
            setUserId(session.user.id)
        }
    }, [isAdmin, session?.user?.id, userId])

    // Build a map for price lookup
    const housesById = useMemo(() => {
        const map = new Map()
        houses.forEach((h) => map.set(h.id || h._id, h))
        return map
    }, [houses])

    const totalCost = useMemo(() => {
        return items.reduce((sum, item) => {
            const house = housesById.get(item.house)
            if (!house) return sum
            return sum + house.price * Number(item.months || 0)
        }, 0)
    }, [items, housesById])

    const updateItem = (index, patch) =>
        setItems((prev) => prev.map((it, i) => (i === index ? { ...it, ...patch } : it)))

    const addItem = () => setItems((prev) => [...prev, emptyItem()])

    const removeItem = (index) =>
        setItems((prev) => prev.length === 1 ? prev : prev.filter((_, i) => i !== index))

    const canSubmit =
        items.length > 0 &&
        items.every((it) => it.house && Number(it.months) >= 1) &&
        (!isAdmin || Boolean(userId))

    const handleSubmit = (e) => {
        e.preventDefault()
        const payload = {
            items: items.map((it) => ({
                house: it.house,
                months: Number(it.months),
            })),
            notes: notes.trim(),
        }
        if (isAdmin && userId) payload.user = userId
        onSubmit(payload)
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
        <>
            {error && (
                <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded mb-6">
                    {error}
                </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6 bg-white p-6 rounded-lg shadow">

                {/* Admin: select booking owner */}
                {isAdmin && (
                    <div>
                        <label className="block text-gray-700 font-semibold mb-1">
                            Book on behalf of *
                        </label>
                        <select
                            required
                            value={userId}
                            onChange={(e) => setUserId(e.target.value)}
                            className="w-full px-4 py-2 border rounded focus:outline-none focus:border-emerald-500"
                        >
                            <option value="">Select user...</option>
                            {users.map((u) => (
                                <option key={u._id} value={u._id}>
                                    {u.name} ({u.email}){u.role === 'admin' ? ' — admin' : ''}
                                </option>
                            ))}
                        </select>
                        <p className="text-xs text-gray-500 mt-1">
                            Admin can create a booking for any user.
                        </p>
                    </div>
                )}

                {/* Properties (items) */}
                <div>
                    <div className="flex justify-between items-center mb-3">
                        <label className="block text-gray-700 font-semibold">
                            Properties *
                        </label>
                        <button
                            type="button"
                            onClick={addItem}
                            className="text-emerald-700 hover:underline text-sm font-medium"
                        >
                            + Add property
                        </button>
                    </div>

                    <div className="space-y-3">
                        {items.map((item, index) => {
                            const house = housesById.get(item.house)
                            const subtotal = house
                                ? house.price * Number(item.months || 0)
                                : 0
                            return (
                                <div
                                    key={index}
                                    className="flex gap-3 items-start bg-gray-50 p-3 rounded border"
                                >
                                    <div className="flex-1">
                                        <select
                                            required
                                            value={item.house}
                                            onChange={(e) =>
                                                updateItem(index, { house: e.target.value })
                                            }
                                            className="w-full px-3 py-2 border rounded focus:outline-none focus:border-emerald-500"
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
                                    </div>

                                    {/* Months */}
                                    <div className="w-28">
                                        <input
                                            type="number"
                                            min="1"
                                            max="24"
                                            required
                                            value={item.months}
                                            onChange={(e) =>
                                                updateItem(index, { months: e.target.value })
                                            }
                                            placeholder="months"
                                            className="w-full px-3 py-2 border rounded focus:outline-none focus:border-emerald-500"
                                        />
                                    </div>

                                    {/* Subtotal */}
                                    <div className="w-24 text-right pt-2 text-sm text-gray-700">
                                        {subtotal ? `$${subtotal}` : '—'}
                                    </div>

                                    {/* Remove */}
                                    <button
                                        type="button"
                                        onClick={() => removeItem(index)}
                                        disabled={items.length === 1}
                                        className="text-red-500 hover:text-red-700 disabled:text-gray-300 text-lg px-2"
                                        title="Remove property"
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
                <div>
                    <label className="block text-gray-700 font-semibold mb-1">
                        Notes
                    </label>
                    <textarea
                        rows="3"
                        maxLength="300"
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                        placeholder="e.g. Need parking, pet friendly..."
                        className="w-full px-4 py-2 border rounded focus:outline-none focus:border-emerald-500"
                    />
                </div>

                {/* Total */}
                {totalCost > 0 && (
                    <div className="bg-emerald-50 border border-emerald-200 px-4 py-3 rounded">
                        <p className="text-gray-700">
                            <strong>Total cost:</strong>{' '}
                            <span className="text-xl font-bold text-emerald-700">
                                ${totalCost}
                            </span>
                            <span className="text-sm text-gray-500 ml-2">
                                ({items.length} {items.length === 1 ? 'property' : 'properties'})
                            </span>
                        </p>
                    </div>
                )}

                <div className="flex gap-4">
                    <button
                        type="submit"
                        disabled={isSubmitting || !canSubmit}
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
        </>
    )
}