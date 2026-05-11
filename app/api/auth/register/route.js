import bcrypt from 'bcryptjs'
import dbConnect from '@/lib/db'
import User from '@/lib/models/User'
import { registerSchema } from '@/lib/validations/user'
import { stripHtml } from '@/lib/sanitize'

export async function POST(request) {
    try {
        await dbConnect()

        const data = await request.json()

        // Step 1: Validate with zod (replaces manual if (!name || !email) checks)
        const result = registerSchema.safeParse(data)
        if (!result.success) {
            const messages = result.error.errors.map((e) => e.message)
            return Response.json(
                { error: messages.join(', ') },
                { status: 400 }
            )
        }

        // Step 2: Sanitize name (strip any HTML tags)
        // email and password don't need stripHtml — zod already normalized them
        const { email, password } = result.data
        const name = stripHtml(result.data.name)

        // Step 3: Check email uniqueness
        const existingUser = await User.findOne({ email })
        if (existingUser) {
            return Response.json(
                { error: 'An account with this email already exists' },
                { status: 409 }
            )
        }

        // Step 4: Hash password and create user
        const hashedPassword = await bcrypt.hash(password, 12)

        const user = await User.create({
            name,
            email,
            password: hashedPassword,
        })

        return Response.json(
            {
                message: 'Registration successful',
                user: {
                    id: user._id,
                    name: user.name,
                    email: user.email,
                    role: user.role,
                },
            },
            { status: 201 }
        )
    } catch (err) {
        // Handle MongoDB duplicate key error (race condition)
        if (err.code === 11000) {
            return Response.json(
                { error: 'An account with this email already exists' },
                { status: 409 }
            )
        }
        return Response.json({ error: 'Server error' }, { status: 500 })
    }
}