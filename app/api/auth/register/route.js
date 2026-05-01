import bcrypt from 'bcryptjs'
import dbConnect from '@/lib/db'
import User from '@/lib/models/User'

export async function POST(request) {
    try {
        const { name, email, password } = await request.json()

        // Manual validation
        if (!name || !email || !password) {
            return Response.json(
                { error: 'All fields are required' },
                { status: 400 }
            )
        }

        if (password.length < 6) {
            return Response.json(
                { error: 'Password must be at least 6 characters' },
                { status: 400 }
            )
        }

        await dbConnect()

        // Check if email already taken
        const existingUser = await User.findOne({ email })
        if (existingUser) {
            return Response.json(
                { error: 'An account with this email already exists' },
                { status: 409 }
            )
        }

        // Hash password (12 salt rounds)
        const hashedPassword = await bcrypt.hash(password, 12)

        // Create user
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
    } catch (error) {
        if (error.name === 'ValidationError') {
            const messages = Object.values(error.errors).map((e) => e.message)
            return Response.json({ error: messages.join(', ') }, { status: 400 })
        }
        return Response.json({ error: 'Server error' }, { status: 500 })
    }
}