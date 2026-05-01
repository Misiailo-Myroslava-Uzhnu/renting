import dbConnect from '@/lib/db'
import User from '@/lib/models/User'
import { authorize } from '@/lib/authorize'

// PUT /api/users/[id] — change role, admin only
export async function PUT(request, { params }) {
    const { session, error } = await authorize('admin')
    if (error) return error

    await dbConnect()
    const { id } = await params

    try {
        const { role } = await request.json()

        if (!['user', 'admin'].includes(role)) {
            return Response.json(
                { error: "Role must be 'user' or 'admin'" },
                { status: 400 }
            )
        }

        // Admin cannot demote themselves
        if (id === session.user.id) {
            return Response.json(
                { error: 'You cannot change your own role' },
                { status: 400 }
            )
        }

        const user = await User.findByIdAndUpdate(
            id,
            { role },
            { new: true }
        ).select('-password')

        if (!user) {
            return Response.json({ error: 'User not found' }, { status: 404 })
        }

        return Response.json(user)
    } catch {
        return Response.json({ error: 'Server error' }, { status: 500 })
    }
}