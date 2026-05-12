import mongoose from 'mongoose'

const houseSchema = new mongoose.Schema(
    {
        title: {
            type: String,
            required: [true, 'Title is required'],
            trim: true,
            maxlength: [150, 'Title cannot exceed 150 characters'],
        },
        type: {
            type: String,
            required: [true, 'Property type is required'],
            enum: {
                values: ['Apartment', 'House', 'Studio', 'Villa'],
                message: 'Type must be: Apartment, House, Studio, or Villa',
            },
        },
        address: {
            type: String,
            required: [true, 'Address is required'],
            trim: true,
        },
        price: {
            type: Number,
            required: [true, 'Price is required'],
            min: [1, 'Price must be at least $1'],
        },
        rooms: {
            type: Number,
            required: [true, 'Number of rooms is required'],
            min: [1, 'Must have at least 1 room'],
        },
        description: {
            type: String,
            default: '',
            trim: true,
        },
        isAvailable: {
            type: Boolean,
            default: true,
        },
    },
    {
        timestamps: true,
        // Makes Mongoose return `id` (string) instead of `_id` (ObjectId)
        // so all existing dashboard code that uses house.id keeps working
        toJSON: {
            transform(doc, ret) {
                ret.id = ret._id.toString()
                delete ret._id
                delete ret.__v
            },
        },
    }
)
// Cascade: when a house is deleted, remove its BookingItems.
// If that leaves a Booking with no items → delete the Booking too.
houseSchema.pre('findOneAndDelete', async function (next) {
    const doc = await this.model.findOne(this.getFilter())
    if (doc) {
        const BookingItem = mongoose.model('BookingItem')
        const Booking = mongoose.model('Booking')

        // 1) Which bookings are affected?
        const affectedBookingIds = await BookingItem
            .find({ house: doc._id })
            .distinct('booking')

        // 2) Remove all BookingItems with this house
        await BookingItem.deleteMany({ house: doc._id })

        // 3) Delete any bookings that are now empty
        for (const bookingId of affectedBookingIds) {
            const remaining = await BookingItem.countDocuments({ booking: bookingId })
            if (remaining === 0) {
                await Booking.deleteOne({ _id: bookingId })
            }
        }
    }
    next()
})
export default mongoose.models.House || mongoose.model('House', houseSchema)