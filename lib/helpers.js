import dbConnect from './db'
import House from './models/House'
import Booking from './models/Booking'

export async function getHouseStats() {
    await dbConnect()

    const houses = await House.find()

    const total = houses.length
    const available = houses.filter((h) => h.isAvailable).length
    const unavailable = total - available
    const types = [...new Set(houses.map((h) => h.type))]
    const avgPrice =
        total > 0
            ? Math.round(houses.reduce((sum, h) => sum + h.price, 0) / total)
            : 0

    return { total, available, unavailable, typesCount: types.length, avgPrice }
}

export async function getBookingStats() {
    await dbConnect()

    const [total, pending, confirmed, completed] = await Promise.all([
        Booking.countDocuments({}),
        Booking.countDocuments({ status: 'pending' }),
        Booking.countDocuments({ status: 'confirmed' }),
        Booking.countDocuments({ status: 'completed' }),
    ])

    return { total, pending, confirmed, completed }
}