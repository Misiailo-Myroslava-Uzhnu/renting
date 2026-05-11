import dbConnect from '@/lib/db'
import User from '@/lib/models/User'
import { authorize } from '@/lib/authorize'
import { updateRoleSchema } from '@/lib/validations/user'

// PUT /api/users/[id] — change role, admin only
export async function PUT(request, { params }) {
    const { session, error } = await authorize('admin')
    if (error) return error

    await dbConnect()
    const { id } = await params

    try {
        const data = await request.json()

        // Validate with zod — only 'user' or 'admin' are accepted
        const result = updateRoleSchema.safeParse(data)
        if (!result.success) {
            const messages = result.error.errors.map((e) => e.message)
            return Response.json(
                { error: messages.join(', ') },
                { status: 400 }
            )
        }

        const { role } = result.data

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