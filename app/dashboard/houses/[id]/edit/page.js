'use client'
import { useEffect, useState } from 'react'
import { useParams } from 'next/navigation'
import Link from 'next/link'
import HouseForm from '@/components/HouseForm'

export default function EditHousePage() {
    const { id } = useParams()
    const [house, setHouse] = useState(null)
    const [loading, setLoading] = useState(true)
    const [loadError, setLoadError] = useState(null)

    useEffect(() => {
        fetch(`/api/houses/${id}`)
            .then((res) => {
                if (!res.ok) throw new Error('House not found')
                return res.json()
            })
            .then((data) => { setHouse(data); setLoading(false) })
            .catch((err) => { setLoadError(err.message); setLoading(false) })
    }, [id])

    if (loading) {
        return (
            <div className="bg-white rounded-lg shadow p-8">
                <div className="h-8 bg-gray-200 rounded w-48 animate-pulse mb-6" />
                <div className="space-y-4">
                    {[...Array(4)].map((_, i) => (
                        <div key={i} className="h-10 bg-gray-200 rounded animate-pulse" />
                    ))}
                </div>
            </div>
        )
    }

    if (loadError) {
        return (
            <div className="bg-red-50 border border-red-200 rounded-lg p-6 text-red-700">
                {loadError}
            </div>
        )
    }

    return (
        <div>
            <Link
                href={`/dashboard/houses/${id}`}
                className="text-emerald-700 hover:underline mb-4 inline-block text-sm"
            >
                ← Back to House Details
            </Link>
            <div className="bg-white rounded-lg shadow p-8">
                <h1 className="text-3xl font-bold mb-6 text-gray-900">
                    Edit: {house.title}
                </h1>
                <HouseForm mode="edit" houseId={id} initialData={house} />
            </div>
        </div>
    )
}