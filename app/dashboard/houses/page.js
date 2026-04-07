'use client'
import { useState, useEffect } from 'react'
import Link from 'next/link'
import HouseActions from '@/components/HouseActions'

export default function DashboardHousesPage() {
    const [houses, setHouses] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)

    async function fetchHouses() {
        try {
            setLoading(true)
            const response = await fetch('/api/houses')
            if (!response.ok) throw new Error('Failed to load houses')
            const data = await response.json()
            setHouses(data)
        } catch (err) {
            setError(err.message)
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        fetchHouses()
    }, [])

    async function handleDelete(id) {
        if (!confirm('Delete this house listing?')) return
        try {
            const response = await fetch(`/api/houses/${id}`, {
                method: 'DELETE'
            })
            if (!response.ok) throw new Error('Failed to delete')
            fetchHouses() // refresh the list
        } catch (err) {
            alert(err.message)
        }
    }

    if (loading) {
        return (
            <div className="flex justify-center items-center py-12">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-emerald-700"></div>
            </div>
        )
    }

    if (error) {
        return (
            <div className="bg-red-50 border border-red-200 rounded p-4">
                <p className="text-red-600">{error}</p>
                <button onClick={fetchHouses} className="mt-2 text-emerald-700 underline">
                    Try again
                </button>
            </div>
        )
    }

    return (
        <div>
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-3xl font-bold text-gray-900">
                    Houses ({houses.length})
                </h1>
                <Link
                    href="/dashboard/houses/new"
                    className="bg-emerald-700 text-white px-5 py-2 rounded hover:bg-emerald-800 transition"
                >
                    + Add House
                </Link>
            </div>

            <div className="bg-white rounded-lg shadow overflow-hidden">
                <table className="w-full">
                    <thead className="bg-gray-50">
                        <tr>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Title</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Type</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Price</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Rooms</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200">
                        {houses.map((house) => (
                            <tr key={house.id} className="hover:bg-gray-50">
                                <td className="px-6 py-4 font-medium text-gray-900">
                                    <Link
                                        href={`/dashboard/houses/${house.id}`}
                                        className="text-emerald-700 hover:underline"
                                    >
                                        {house.title}
                                    </Link>
                                </td>
                                <td className="px-6 py-4 text-gray-700">{house.type}</td>
                                <td className="px-6 py-4 text-gray-700">${house.price}</td>
                                <td className="px-6 py-4 text-gray-700">{house.rooms}</td>
                                <td className="px-6 py-4">
                                    {house.isAvailable ? (
                                        <span className="text-xs px-2 py-1 rounded-full bg-emerald-100 text-emerald-700">Available</span>
                                    ) : (
                                        <span className="text-xs px-2 py-1 rounded-full bg-red-100 text-red-700">Taken</span>
                                    )}
                                </td>
                                <td className="px-6 py-4">
                                    <button
                                        onClick={() => handleDelete(house.id)}
                                        className="text-red-600 hover:text-red-800 text-sm"
                                    >
                                        Delete
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    )
}