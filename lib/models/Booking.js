import mongoose from 'mongoose'

const bookingSchema = new mongoose.Schema(
    {
        user: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User',
            required: [true, 'User is required'],
            index: true,
        },
        totalCost: {
            type: Number,
            required: true,
            min: 0,
        },
        status: {
            type: String,
            enum: ['pending', 'confirmed', 'in_progress', 'completed', 'cancelled'],
            default: 'pending',
            index: true,
        },
        notes: {
            type: String,
            maxlength: 300,
            default: '',
            trim: true,
        },
    },
    {
        timestamps: true,
        toJSON: { virtuals: true },
        toObject: { virtuals: true },
    }
)

bookingSchema.index({ user: 1, createdAt: -1 })

// Virtual populate: Booking.items — зворотній зв'язок з BookingItem.booking
bookingSchema.virtual('items', {
    ref: 'BookingItem',
    localField: '_id',
    foreignField: 'booking',
})

// Cascade: при видаленні бронювання — видаляємо всі його BookingItem-и
bookingSchema.pre('findOneAndDelete', async function (next) {
    const doc = await this.model.findOne(this.getFilter())
    if (doc) {
        await mongoose.model('BookingItem').deleteMany({ booking: doc._id })
    }
    next()
})

export default mongoose.models.Booking || mongoose.model('Booking', bookingSchema)