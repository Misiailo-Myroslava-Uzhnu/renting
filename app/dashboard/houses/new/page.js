'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'

export default function NewHousePage() {
    const router = useRouter()
    const [saving, setSaving] = useState(false)
    const [error, setError] = useState(null)

    async function handleSubmit(e) {
        e.preventDefault()
        setSaving(true)
        setError(null)

        const formData = new FormData(e.target)
        const data = {
            title: formData.get('title'),
            type: formData.get('type'),
            address: formData.get('address'),
            price: Number(formData.get('price')),
            rooms: Number(formData.get('rooms')),
            description: formData.get('description'),
            isAvailable: formData.get('isAvailable') === 'on',
        }

        try {
            const response = await fetch('/api/houses', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(data),
            })

            if (!response.ok) {
                const result = await response.json()
                throw new Error(result.error || 'Failed to create')
            }

            router.push('/dashboard/houses')
        } catch (err) {
            setError(err.message)
        } finally {
            setSaving(false)
        }
    }

    return (
        <div>
            <Link href="/dashboard/houses" className="text-emerald-700 hover:underline mb-4 inline-block text-sm">
                ← Back to Houses
            </Link>

            <div className="bg-white rounded-lg shadow p-8">
                <h1 className="text-3xl font-bold mb-6 text-gray-900">Add New House</h1>

                {error && (
                    <div className="bg-red-50 border border-red-200 rounded p-4 mb-6">
                        <p className="text-red-600">{error}</p>
                    </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                        <div>
                            <label className="block text-gray-700 font-semibold mb-1">Title *</label>
                            <input type="text" name="title" required
                                className="w-full px-4 py-2 border rounded focus:outline-none focus:border-emerald-500" />
                        </div>

                        <div>
                            <label className="block text-gray-700 font-semibold mb-1">Type *</label>
                            <select name="type" required
                                className="w-full px-4 py-2 border rounded focus:outline-none focus:border-emerald-500">
                                <option value="">Select type...</option>
                                <option value="Apartment">Apartment</option>
                                <option value="House">House</option>
                                <option value="Studio">Studio</option>
                                <option value="Villa">Villa</option>
                            </select>
                        </div>

                        <div className="md:col-span-2">
                            <label className="block text-gray-700 font-semibold mb-1">Address *</label>
                            <input type="text" name="address" required
                                className="w-full px-4 py-2 border rounded focus:outline-none focus:border-emerald-500" />
                        </div>

                        <div>
                            <label className="block text-gray-700 font-semibold mb-1">Price ($/month) *</label>
                            <input type="number" name="price" required min="1"
                                className="w-full px-4 py-2 border rounded focus:outline-none focus:border-emerald-500" />
                        </div>

                        <div>
                            <label className="block text-gray-700 font-semibold mb-1">Number of Rooms *</label>
                            <input type="number" name="rooms" required min="1"
                                className="w-full px-4 py-2 border rounded focus:outline-none focus:border-emerald-500" />
                        </div>

                    </div>

                    <div>
                        <label className="block text-gray-700 font-semibold mb-1">Description</label>
                        <textarea name="description" rows="4"
                            className="w-full px-4 py-2 border rounded focus:outline-none focus:border-emerald-500" />
                    </div>

                    <label className="flex items-center gap-2 cursor-pointer">
                        <input type="checkbox" name="isAvailable" defaultChecked
                            className="w-4 h-4 accent-emerald-600" />
                        <span className="text-gray-700 font-semibold">Available for rent</span>
                    </label>

                    <div className="flex gap-4">
                        <button type="submit" disabled={saving}
                            className="bg-emerald-700 text-white px-6 py-3 rounded hover:bg-emerald-800 font-semibold disabled:opacity-60">
                            {saving ? 'Saving...' : 'Create Listing'}
                        </button>
                        <Link href="/dashboard/houses"
                            className="bg-gray-200 text-gray-700 px-6 py-3 rounded hover:bg-gray-300 font-semibold inline-block">
                            Cancel
                        </Link>
                    </div>
                </form>
            </div>
        </div>
    )
}