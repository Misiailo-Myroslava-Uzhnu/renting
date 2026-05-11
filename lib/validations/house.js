import { z } from 'zod'

export const createHouseSchema = z.object({
    title: z
        .string({ required_error: 'Title is required' })
        .min(1, 'Title is required')
        .max(150, 'Title cannot exceed 150 characters')
        .trim(),

    type: z.enum(['Apartment', 'House', 'Studio', 'Villa'], {
        errorMap: () => ({
            message: 'Type must be: Apartment, House, Studio, or Villa',
        }),
    }),

    address: z
        .string({ required_error: 'Address is required' })
        .min(1, 'Address is required')
        .max(200, 'Address cannot exceed 200 characters')
        .trim(),

    price: z
        .number({
            required_error: 'Price is required',
            invalid_type_error: 'Price must be a number',
        })
        .min(1, 'Price must be at least $1'),

    rooms: z
        .number({
            required_error: 'Number of rooms is required',
            invalid_type_error: 'Rooms must be a number',
        })
        .int('Rooms must be a whole number')
        .min(1, 'Must have at least 1 room'),

    description: z
        .string()
        .max(1000, 'Description cannot exceed 1000 characters')
        .trim()
        .optional()
        .default(''),

    isAvailable: z.boolean().optional().default(true),
})

// For PUT — all fields become optional (partial update)
export const updateHouseSchema = createHouseSchema.partial()