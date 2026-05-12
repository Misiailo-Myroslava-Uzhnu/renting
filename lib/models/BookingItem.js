import mongoose from 'mongoose'

const bookingItemSchema = new mongoose.Schema(
    {
        booking: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Booking',
            required: true,
            index: true,
        },
        house: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'House',
            required: true,
            index: true,
        },
        months: {
            type: Number,
            required: true,
            min: 1,
            max: 24, // max 2 years
        },
        priceAtBooking: {
            type: Number,
            required: true,
            min: 0, // price snapshot at the time of booking
        },
    },
    { timestamps: true }
)

export default mongoose.models.BookingItem ||
    mongoose.model('BookingItem', bookingItemSchema)