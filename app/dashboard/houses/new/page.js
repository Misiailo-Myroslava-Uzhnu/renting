'use client'
import Link from 'next/link'
import HouseForm from '@/components/HouseForm'

export default function NewHousePage() {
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
                <HouseForm mode="create" />
            </div>
        </div>
    )
}