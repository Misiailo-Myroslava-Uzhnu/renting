import { z } from 'zod'

const objectIdSchema = z
    .string()
    .regex(/^[a-fA-F0-9]{24}$/, 'Invalid ID format')

const bookingItemInputSchema = z.object({
    house: objectIdSchema,
    months: z.number().int().min(1).max(24),
})

export const createBookingSchema = z.object({
    // user — optional; only respected when request comes from admin.
    // Regular users cannot book on behalf of someone else — server ignores
    // this field and uses session.user.id instead.
    user: objectIdSchema.optional(),

    items: z
        .array(bookingItemInputSchema)
        .min(1, 'Booking must include at least one property')
        .max(10, 'Maximum 10 properties per booking'),

    notes: z.string().max(300).trim().optional().default(''),
})

export const updateBookingSchema = z
    .object({
        status: z
            .enum(['pending', 'confirmed', 'in_progress', 'completed', 'cancelled'])
            .optional(),
        notes: z.string().max(300).trim().optional(),
    })
    .refine((d) => Object.keys(d).length > 0, {
        message: 'No data to update',
    })

// Regular user can only cancel their own pending booking
export const userUpdateBookingSchema = z.object({
    status: z.literal('cancelled'),
})