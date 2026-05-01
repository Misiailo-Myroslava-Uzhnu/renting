import CredentialsProvider from 'next-auth/providers/credentials'
import bcrypt from 'bcryptjs'
import dbConnect from '@/lib/db'
import User from '@/lib/models/User'

export const authOptions = {
    providers: [
        CredentialsProvider({
            name: 'credentials',
            credentials: {
                email: { label: 'Email', type: 'email' },
                password: { label: 'Password', type: 'password' },
            },
            async authorize(credentials) {
                if (!credentials?.email || !credentials?.password) {
                    throw new Error('Please enter email and password')
                }

                await dbConnect()

                // Explicitly select password (it has select: false in schema)
                const user = await User.findOne({
                    email: credentials.email,
                }).select('+password')

                if (!user) {
                    throw new Error('Invalid email or password')
                }

                const isPasswordCorrect = await bcrypt.compare(
                    credentials.password,
                    user.password
                )

                if (!isPasswordCorrect) {
                    throw new Error('Invalid email or password')
                }

                // Return user object WITHOUT password
                return {
                    id: user._id.toString(),
                    name: user.name,
                    email: user.email,
                    role: user.role,
                }
            },
        }),
    ],

    session: {
        strategy: 'jwt',
    },

    callbacks: {
        async jwt({ token, user }) {
            // On first sign-in, add extra fields to the token
            if (user) {
                token.role = user.role
                token.id = user.id
            }
            return token
        },

        async session({ session, token }) {
            // Copy fields from token into the session object
            if (session.user) {
                session.user.role = token.role
                session.user.id = token.id
            }
            return session
        },
    },

    pages: {
        signIn: '/auth/login', // our custom login page
    },

    secret: process.env.NEXTAUTH_SECRET,
}