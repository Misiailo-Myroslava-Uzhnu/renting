'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { useSession } from 'next-auth/react'

export default function HouseActions({ houseId, houseTitle }) {
    const [showConfirm, setShowConfirm] = useState(false)
    const [deleting, setDeleting] = useState(false)
    const router = useRouter()
    const { data: session } = useSession()
    const isAdmin = session?.user?.role === 'admin'

    // Non-admin users see nothing
    if (!isAdmin) return null

    function handleEdit() {
        router.push(`/dashboard/houses/${houseId}/edit`)
    }

    async function handleDelete() {
        setDeleting(true)
        try {
            const response = await fetch(`/api/houses/${houseId}`, {
                method: 'DELETE',
            })
            if (!response.ok) throw new Error('Failed to delete')
            router.push('/dashboard/houses')
            router.refresh()
        } catch (err) {
            alert(err.message)
            setDeleting(false)
            setShowConfirm(false)
        }
    }

    if (showConfirm) {
        return (
            <div className="flex items-center gap-2">
                <span className="text-red-600 font-semibold text-sm">
                    Delete &quot;{houseTitle}&quot;?
                </span>
                <button
                    onClick={handleDelete}
                    disabled={deleting}
                    className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700 cursor-pointer text-sm disabled:opacity-60"
                >
                    {deleting ? 'Deleting...' : 'Yes, delete'}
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
            <button
                onClick={handleEdit}
                className="bg-emerald-700 text-white px-4 py-2 rounded hover:bg-emerald-800 cursor-pointer text-sm"
            >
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