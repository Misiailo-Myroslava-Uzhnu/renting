'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { toast } from 'sonner'        // ← ADD

export default function RoleToggle({ userId, currentRole, currentUserId }) {
    const [loading, setLoading] = useState(false)
    const router = useRouter()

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
                const data = await response.json().catch(() => ({}))
                toast.error(data.error || 'Failed to change role')    // ← toast
                return
            }
            toast.success(`Role changed to: ${newRole}`)              // ← toast
            router.refresh()
        } catch {
            toast.error('Connection error')                            // ← toast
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