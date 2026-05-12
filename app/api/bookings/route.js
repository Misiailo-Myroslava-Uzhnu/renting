import dbConnect from '@/lib/db'
import Booking from '@/lib/models/Booking'
import BookingItem from '@/lib/models/BookingItem'
import House from '@/lib/models/House'
import User from '@/lib/models/User'
import { authorize } from '@/lib/authorize'
import { createBookingSchema } from '@/lib/validations/booking'
import { sanitizeObject } from '@/lib/sanitize'

// Register models for populate()
void [User, House, BookingItem]

// GET /api/bookings
// Admin → all bookings; user → only their own
// ?status=pending   ?house=<id>
export async function GET(request) {
    const { session, error } = await authorize()
    if (error) return error

    await dbConnect()

    const { searchParams } = new URL(request.url)
    const status = searchParams.get('status')
    const houseId = searchParams.get('house')

    const filter =
        session.user.role === 'admin' ? {} : { user: session.user.id }

    if (status) filter.status = status

    // ?house=<id> — only bookings that include this house
    if (houseId) {
        const bookingIds = await BookingItem
            .find({ house: houseId })
            .distinct('booking')
        filter._id = { $in: bookingIds }
    }

    const bookings = await Booking.find(filter)
        .populate({ path: 'user', select: 'name email role' })
        .populate({
            path: 'items',
            populate: { path: 'house', select: 'title type address price' },
        })
        .sort({ createdAt: -1 })

    return Response.json(bookings)
}

// POST /api/bookings — any authenticated user
export async function POST(request) {
    const { session, error } = await authorize()
    if (error) return error

    await dbConnect()

    let createdBookingId = null

    try {
        const data = await request.json()

        // Step 1: Validate
        const result = createBookingSchema.safeParse(data)
        if (!result.success) {
            const messages = result.error.errors.map((e) => e.message)
            return Response.json({ errors: messages }, { status: 400 })
        }

        const sanitized = sanitizeObject(result.data)

        // Step 2: Determine owner
        // Admin can specify another user; regular user always books for themselves
        let ownerUserId = session.user.id
        if (session.user.role === 'admin' && sanitized.user) {
            const targetUser = await User.findById(sanitized.user)
            if (!targetUser) {
                return Response.json({ error: 'User not found' }, { status: 404 })
            }
            ownerUserId = targetUser._id
        }

        // Step 3: Fetch all houses in one query
        const houseIds = sanitized.items.map((i) => i.house)
        const houses = await House.find({ _id: { $in: houseIds } })
        const houseById = new Map(houses.map((h) => [h.id, h]))

        // Step 4: Validate that all houses exist and are available
        for (const item of sanitized.items) {
            const house = houseById.get(item.house) ||
                houses.find((h) => h._id.toString() === item.house)
            if (!house) {
                return Response.json(
                    { error: `House not found: ${item.house}` },
                    { status: 404 }
                )
            }
            if (!house.isAvailable) {
                return Response.json(
                    { error: `House is not available: ${house.title}` },
                    { status: 409 }
                )
            }
        }

        // Step 5: Calculate totalCost on server (zero trust)
        const totalCost = sanitized.items.reduce((sum, item) => {
            const house = houses.find((h) => h._id.toString() === item.house)
            return sum + house.price * item.months
        }, 0)

        // Step 6: Create Booking
        const booking = await Booking.create({
            user: ownerUserId,
            totalCost,
            notes: sanitized.notes,
        })
        createdBookingId = booking._id

        // Step 7: Create BookingItems (priceAtBooking = snapshot of current price)
        const itemsToCreate = sanitized.items.map((item) => {
            const house = houses.find((h) => h._id.toString() === item.house)
            return {
                booking: booking._id,
                house: house._id,
                months: item.months,
                priceAtBooking: house.price,
            }
        })
        await BookingItem.insertMany(itemsToCreate)

        // Step 8: Return populated booking
        const populated = await Booking.findById(booking._id)
            .populate({ path: 'user', select: 'name email' })
            .populate({
                path: 'items',
                populate: { path: 'house', select: 'title type address price' },
            })

        return Response.json(populated, { status: 201 })
    } catch (err) {
        // Manual rollback: if Booking was created but insertMany failed
        if (createdBookingId) {
            try {
                await Booking.deleteOne({ _id: createdBookingId })
            } catch {
                // best-effort, don't override main error response
            }
        }
        if (err instanceof SyntaxError) {
            return Response.json({ error: 'Invalid JSON body' }, { status: 400 })
        }
        return Response.json({ error: 'Server error' }, { status: 500 })
    }
}