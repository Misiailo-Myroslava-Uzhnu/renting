import dbConnect from '@/lib/db'
import Booking from '@/lib/models/Booking'
import BookingItem from '@/lib/models/BookingItem'
import House from '@/lib/models/House'
import User from '@/lib/models/User'
import { authorize } from '@/lib/authorize'
import { updateBookingSchema, userUpdateBookingSchema } from '@/lib/validations/booking'
import { sanitizeObject } from '@/lib/sanitize'

// Register models for populate()
void [House, User, BookingItem]

// GET /api/bookings/[id] — owner or admin (IDOR protection)
export async function GET(request, { params }) {
    const { session, error } = await authorize()
    if (error) return error

    await dbConnect()
    const { id } = await params

    try {
        const booking = await Booking.findById(id)
            .populate({ path: 'user', select: 'name email role' })
            .populate({
                path: 'items',
                populate: {
                    path: 'house',
                    select: 'title type address price description',
                },
            })

        if (!booking) {
            return Response.json({ error: 'Booking not found' }, { status: 404 })
        }

        const isOwner = booking.user?._id?.toString() === session.user.id
        if (session.user.role !== 'admin' && !isOwner) {
            return Response.json({ error: 'Access denied' }, { status: 403 })
        }

        return Response.json(booking)
    } catch {
        return Response.json({ error: 'Invalid ID' }, { status: 400 })
    }
}

// PUT /api/bookings/[id]
// Admin: update status/notes; user (owner): cancel pending only
export async function PUT(request, { params }) {
    const { session, error } = await authorize()
    if (error) return error

    await dbConnect()
    const { id } = await params

    try {
        const booking = await Booking.findById(id)
        if (!booking) {
            return Response.json({ error: 'Booking not found' }, { status: 404 })
        }

        const isAdmin = session.user.role === 'admin'
        const isOwner = booking.user.toString() === session.user.id

        if (!isAdmin && !isOwner) {
            return Response.json({ error: 'Access denied' }, { status: 403 })
        }

        const body = await request.json()
        const schema = isAdmin ? updateBookingSchema : userUpdateBookingSchema

        const result = schema.safeParse(body)
        if (!result.success) {
            const messages = result.error.errors.map((e) => e.message)
            return Response.json({ errors: messages }, { status: 400 })
        }

        // User can only cancel a pending booking
        if (!isAdmin && booking.status !== 'pending') {
            return Response.json(
                { error: 'Only pending bookings can be cancelled' },
                { status: 409 }
            )
        }

        const sanitized = sanitizeObject(result.data)

        const updated = await Booking.findByIdAndUpdate(id, sanitized, {
            new: true,
            runValidators: true,
        })
            .populate({ path: 'user', select: 'name email' })
            .populate({
                path: 'items',
                populate: { path: 'house', select: 'title type address price' },
            })

        return Response.json(updated)
    } catch (err) {
        if (err instanceof SyntaxError) {
            return Response.json({ error: 'Invalid JSON' }, { status: 400 })
        }
        return Response.json({ error: 'Server error' }, { status: 500 })
    }
}

// DELETE /api/bookings/[id] — admin only
// findByIdAndDelete triggers pre-hook → cascade deletes BookingItems
export async function DELETE(request, { params }) {
    const { error } = await authorize('admin')
    if (error) return error

    await dbConnect()
    const { id } = await params

    try {
        const deleted = await Booking.findByIdAndDelete(id)
        if (!deleted) {
            return Response.json({ error: 'Booking not found' }, { status: 404 })
        }
        return Response.json({ message: 'Booking deleted successfully' })
    } catch {
        return Response.json({ error: 'Invalid ID' }, { status: 400 })
    }
}