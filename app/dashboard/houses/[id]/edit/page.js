'use client'
import { useState, useEffect } from 'react'
import { useParams, useRouter } from 'next/navigation'
import Link from 'next/link'
import HouseForm from '@/components/HouseForm'

export default function EditHousePage() {
    const { id } = useParams()
    const router = useRouter()

    const [house, setHouse] = useState(null)
    const [loading, setLoading] = useState(true)
    const [loadError, setLoadError] = useState(null)
    const [submitError, setSubmitError] = useState(null)
    const [isSubmitting, setIsSubmitting] = useState(false)

    useEffect(() => {
        fetch(`/api/houses/${id}`)
            .then((res) => {
                if (!res.ok) throw new Error('House not found')
                return res.json()
            })
            .then((data) => {
                setHouse(data)
                setLoading(false)
            })
            .catch((err) => {
                setLoadError(err.message)
                setLoading(false)
            })
    }, [id])

    async function handleSubmit(formData) {
        setSubmitError(null)
        setIsSubmitting(true)
        try {
            const response = await fetch(`/api/houses/${id}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData),
            })
            if (!response.ok) {
                const result = await response.json()
                throw new Error(result.error || 'Failed to update')
            }
            router.push(`/dashboard/houses/${id}`)
        } catch (err) {
            setSubmitError(err.message)
            setIsSubmitting(false)
        }
    }

    if (loading) {
        return (
            <div>
                <div className="h-4 bg-gray-200 rounded w-32 mb-4 animate-pulse"></div>
                <div className="bg-white rounded-lg shadow p-8">
                    <div className="h-8 bg-gray-200 rounded w-48 animate-pulse mb-6"></div>
                    <div className="space-y-4">
                        {[...Array(4)].map((_, i) => (
                            <div key={i} className="h-10 bg-gray-200 rounded animate-pulse"></div>
                        ))}
                    </div>
                </div>
            </div>
        )
    }

    if (loadError) {
        return (
            <div>
                <Link
                    href="/dashboard/houses"
                    className="text-emerald-700 hover:underline mb-4 inline-block text-sm"
                >
                    ← Back to Houses
                </Link>
                <div className="bg-red-50 border border-red-200 rounded-lg p-6 text-center">
                    <h2 className="text-2xl font-bold text-red-600 mb-2">Error</h2>
                    <p className="text-gray-600">{loadError}</p>
                </div>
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
                <HouseForm
                    initialData={house}
                    onSubmit={handleSubmit}
                    submitLabel="Save Changes"
                    isSubmitting={isSubmitting}
                    error={submitError}
                />
            </div>
        </div>
    )
}