'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import HouseForm from '@/components/HouseForm'

export default function NewHousePage() {
    const router = useRouter()
    const [error, setError] = useState(null)
    const [isSubmitting, setIsSubmitting] = useState(false)

    async function handleSubmit(formData) {
        setError(null)
        setIsSubmitting(true)
        try {
            const response = await fetch('/api/houses', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData),
            })
            if (!response.ok) {
                const result = await response.json()
                throw new Error(result.error || 'Failed to create listing')
            }
            router.push('/dashboard/houses')
        } catch (err) {
            setError(err.message)
            setIsSubmitting(false)
        }
    }

    return (
        <div>
            <Link
                href="/dashboard/houses"
                className="text-emerald-700 hover:underline mb-4 inline-block text-sm"
            >
                ← Back to Houses
            </Link>
            <div className="bg-white rounded-lg shadow p-8">
                <h1 className="text-3xl font-bold mb-6 text-gray-900">Add New House</h1>
                <HouseForm
                    onSubmit={handleSubmit}
                    submitLabel="Create Listing"
                    isSubmitting={isSubmitting}
                    error={error}
                />
            </div>
        </div>
    )
}