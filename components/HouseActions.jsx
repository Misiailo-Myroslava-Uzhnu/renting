'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'

export default function HouseActions({ houseId }) {
    const [showConfirm, setShowConfirm] = useState(false)
    const router = useRouter()

    const handleDelete = () => {
        // In later weeks this will call a real API to delete from the database
        console.log(`Deleting house ${houseId}`)
        setShowConfirm(false)
        router.push('/dashboard/houses')
    }

    if (showConfirm) {
        return (
            <div className="flex items-center gap-2">
                <span className="text-red-600 font-semibold">Are you sure?</span>
                <button
                    onClick={handleDelete}
                    className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700 cursor-pointer text-sm"
                >
                    Yes, delete
                </button>
                <button
                    onClick={() => setShowConfirm(false)}
                    className="bg-gray-200 text-gray-700 px-4 py-2 rounded hover:bg-gray-300 cursor-pointer text-sm"
                >
                    Cancel
                </button>
            </div>
        )
    }

    return (
        <div className="flex gap-2">
            <button className="bg-emerald-700 text-white px-4 py-2 rounded hover:bg-emerald-800 cursor-pointer text-sm">
                Edit
            </button>
            <button
                onClick={() => setShowConfirm(true)}
                className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700 cursor-pointer text-sm"
            >
                Delete
            </button>
        </div>
    )
}