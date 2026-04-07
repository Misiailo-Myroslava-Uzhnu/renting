'use client'
import { useState, useEffect, use } from 'react'
import Link from 'next/link'
import HouseActions from '@/components/HouseActions'

export default function DashboardHouseDetailPage({ params }) {
    const { id } = use(params)
    const [house, setHouse] = useState(null)
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)

    useEffect(() => {
        async function fetchHouse() {
            try {
                const response = await fetch(`/api/houses/${id}`)
                if (!response.ok) {
                    if (response.status === 404) throw new Error('House not found')
                    throw new Error('Failed to load')
                }
                const data = await response.json()
                setHouse(data)
            } catch (err) {
                setError(err.message)
            } finally {
                setLoading(false)
            }
        }
        fetchHouse()
    }, [id])

    if (loading) {
        return (
            <div className="flex justify-center items-center py-12">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-emerald-700"></div>
            </div>
        )
    }

    if (error) {
        return (
            <div className="text-center py-12">
                <h1 className="text-4xl font-bold text-gray-400 mb-4">404</h1>
                <p className="text-gray-600 mb-4">{error}</p>
                <Link href="/dashboard/houses" className="text-emerald-700 hover:underline">
                    ← Back to Houses
                </Link>
            </div>
        )
    }

    return (
        <div>
            <Link href="/dashboard/houses" className="text-emerald-700 hover:underline mb-4 inline-block text-sm">
                ← Back to Houses
            </Link>

            <div className="bg-white rounded-lg shadow p-8">
                <div className="flex justify-between items-start mb-6">
                    <div className="flex items-center gap-4">
                        <span className="text-5xl">
                            {house.type === "House" ? "🏡" : house.type === "Studio" ? "🏙️" : house.type === "Villa" ? "🏰" : "🏢"}
                        </span>
                        <h1 className="text-3xl font-bold text-gray-900">{house.title}</h1>
                    </div>
                    <HouseActions houseId={house.id} houseTitle={house.title} />
                </div>

                <div className="grid grid-cols-2 gap-6 mb-6">
                    <div>
                        <h3 className="text-gray-500 text-xs font-bold uppercase mb-1">Type</h3>
                        <p className="text-gray-900">{house.type}</p>
                    </div>
                    <div>
                        <h3 className="text-gray-500 text-xs font-bold uppercase mb-1">Address</h3>
                        <p className="text-gray-900">{house.address}</p>
                    </div>
                    <div>
                        <h3 className="text-gray-500 text-xs font-bold uppercase mb-1">Price</h3>
                        <p className="text-gray-900 font-bold text-emerald-700">${house.price} / month</p>
                    </div>
                    <div>
                        <h3 className="text-gray-500 text-xs font-bold uppercase mb-1">Rooms</h3>
                        <p className="text-gray-900">{house.rooms}</p>
                    </div>
                    <div>
                        <h3 className="text-gray-500 text-xs font-bold uppercase mb-1">Availability</h3>
                        {house.isAvailable ? (
                            <span className="text-emerald-600 font-semibold">Available</span>
                        ) : (
                            <span className="text-red-600 font-semibold">Taken</span>
                        )}
                    </div>
                </div>

                <div>
                    <h3 className="text-gray-500 text-xs font-bold uppercase mb-2">Description</h3>
                    <p className="text-gray-700 leading-relaxed">{house.description}</p>
                </div>
            </div>
        </div>
    )
}