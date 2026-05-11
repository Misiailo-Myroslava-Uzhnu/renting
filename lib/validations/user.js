import { z } from 'zod'

export const registerSchema = z.object({
    name: z
        .string({ required_error: 'Name is required' })
        .min(2, 'Name must be at least 2 characters')
        .max(50, 'Name cannot exceed 50 characters')
        .trim(),

    email: z
        .string({ required_error: 'Email is required' })
        .email('Invalid email format')
        .toLowerCase()
        .trim(),

    password: z
        .string({ required_error: 'Password is required' })
        .min(6, 'Password must be at least 6 characters')
        .max(100, 'Password cannot exceed 100 characters'),
})

export const updateRoleSchema = z.object({
    role: z.enum(['user', 'admin'], {
        errorMap: () => ({
            message: "Role must be 'user' or 'admin'",
        }),
    }),
})