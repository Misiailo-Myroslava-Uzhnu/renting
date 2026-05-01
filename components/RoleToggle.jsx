'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'

export default function RoleToggle({ userId, currentRole, currentUserId }) {
    const [loading, setLoading] = useState(false)
    const router = useRouter()

    // Don't show button for the currently logged-in admin
    if (userId === currentUserId) {
        return <span className="text-xs text-gray-400">(you)</span>
    }

    const newRole = currentRole === 'admin' ? 'user' : 'admin'

    async function handleToggle() {
        setLoading(true)
        try {
            const response = await fetch(`/api/users/${userId}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ role: newRole }),
            })
            if (!response.ok) {
                const data = await response.json()
                alert(data.error || 'Failed to change role')
                return
            }
            router.refresh() // re-render Server Component with new data
        } catch {
            alert('Connection error')
        } finally {
            setLoading(false)
        }
    }

    return (
        <button
            onClick={handleToggle}
            disabled={loading}
            className="text-xs px-2 py-1 rounded bg-gray-100 hover:bg-gray-200 text-gray-600 transition disabled:opacity-50 cursor-pointer"
        >
            {loading ? '...' : `→ ${newRole}`}
        </button>
    )
}