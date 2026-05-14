import { z } from 'zod'

export const loginSchema = z.object({
    email: z
        .string({ required_error: 'Email is required' })
        .email('Invalid email format')
        .toLowerCase()
        .trim(),
    password: z
        .string({ required_error: 'Password is required' })
        .min(1, 'Password is required'),
})

// confirmPassword is UI-only — NOT sent to the server
export const registerFormSchema = z
    .object({
        name: z
            .string()
            .min(2, 'Name must be at least 2 characters')
            .max(50, 'Name cannot exceed 50 characters')
            .trim(),
        email: z.string().email('Invalid email format').toLowerCase().trim(),
        password: z
            .string()
            .min(6, 'Password must be at least 6 characters')
            .max(100, 'Password cannot exceed 100 characters'),
        confirmPassword: z.string().min(6, 'Please confirm your password'),
    })
    .refine((data) => data.password === data.confirmPassword, {
        message: 'Passwords do not match',
        path: ['confirmPassword'], // error appears under confirmPassword field
    })