import dbConnect from '@/lib/db'
import House from '@/lib/models/House'
import User from '@/lib/models/User'
import Booking from '@/lib/models/Booking'
import BookingItem from '@/lib/models/BookingItem'
import bcrypt from 'bcryptjs'

const initialHouses = [
    {
        title: 'Cozy Studio in City Center', type: 'Studio',
        address: '12 Shevchenka St, Uzhhorod', price: 350, rooms: 1,
        description: 'Bright, fully furnished studio with Wi-Fi and parking.', isAvailable: true
    },
    {
        title: 'Spacious Family House', type: 'House',
        address: '5 Lesi Ukrainky Ave, Uzhhorod', price: 700, rooms: 4,
        description: 'Large house with private garden and garage.', isAvailable: true
    },
    {
        title: 'Modern 2-Room Apartment', type: 'Apartment',
        address: '88 Nezalezhnosti Blvd, Uzhhorod', price: 480, rooms: 2,
        description: 'Renovated apartment on the 5th floor.', isAvailable: false
    },
    {
        title: 'Luxury Villa with Pool', type: 'Villa',
        address: '3 Prykarpatska St, Uzhhorod', price: 1500, rooms: 6,
        description: 'Stunning villa with private pool and cinema.', isAvailable: true
    },
    {
        title: 'Budget Studio near University', type: 'Studio',
        address: '21 Universytetska St, Uzhhorod', price: 220, rooms: 1,
        description: 'Affordable studio, ideal for students.', isAvailable: true
    },
    {
        title: 'Quiet Suburban House', type: 'House',
        address: '7 Lisova St, Uzhhorod', price: 600, rooms: 3,
        description: 'Peaceful house with large backyard.', isAvailable: false
    },
    {
        title: 'Central 3-Room Apartment', type: 'Apartment',
        address: '14 Koriatovycha Sq, Uzhhorod', price: 550, rooms: 3,
        description: 'Bright apartment in the heart of the city.', isAvailable: true
    },
    {
        title: 'Countryside Villa', type: 'Villa',
        address: '2 Sadova St, Nevytske', price: 1100, rooms: 5,
        description: 'Charming villa with terrace and mountain views.', isAvailable: true
    },
]

// Helper: create Booking + its BookingItems together
async function seedBooking({ user, items, status, notes = '' }) {
    const totalCost = items.reduce(
        (sum, it) => sum + it.house.price * it.months,
        0
    )
    const booking = await Booking.create({
        user: user._id,
        totalCost,
        status,
        notes,
    })
    await BookingItem.insertMany(
        items.map((it) => ({
            booking: booking._id,
            house: it.house._id,
            months: it.months,
            priceAtBooking: it.house.price,
        }))
    )
    return booking
}

export async function GET() {
    try {
        await dbConnect()

        // Houses
        await House.deleteMany({})
        const houses = await House.create(initialHouses)

        // Users
        await User.deleteMany({})
        const hashedPassword = await bcrypt.hash('password123', 10)
        const users = await User.insertMany([
            { name: 'Admin User', email: 'admin@test.com', password: hashedPassword, role: 'admin' },
            { name: 'Regular User', email: 'user@test.com', password: hashedPassword, role: 'user' },
            { name: 'Olena', email: 'olena@test.com', password: hashedPassword, role: 'user' },
        ])

        // Bookings
        await Booking.deleteMany({})
        await BookingItem.deleteMany({})

        const [admin, userOne, userTwo] = users
        const [studio1, familyHouse, , luxVilla, budgetStudio, , centralApt, countryVilla] = houses

        const bookings = []

        // Many-to-many in action: one booking covers 2 houses
        bookings.push(await seedBooking({
            user: userOne,
            items: [
                { house: studio1, months: 3 },
                { house: centralApt, months: 3 },
            ],
            status: 'pending',
            notes: 'Need parking for both',
        }))

        bookings.push(await seedBooking({
            user: userOne,
            items: [{ house: familyHouse, months: 12 }],
            status: 'completed',
        }))

        bookings.push(await seedBooking({
            user: userTwo,
            items: [
                { house: luxVilla, months: 2 },
                { house: countryVilla, months: 2 },
            ],
            status: 'confirmed',
            notes: 'Checking both villas',
        }))

        bookings.push(await seedBooking({
            user: userTwo,
            items: [{ house: budgetStudio, months: 6 }],
            status: 'in_progress',
        }))

        bookings.push(await seedBooking({
            user: admin,
            items: [{ house: centralApt, months: 1 }],
            status: 'completed',
        }))

        const itemsCount = await BookingItem.countDocuments({})

        return Response.json({
            message: 'Database seeded successfully',
            houses: houses.length,
            users: users.length,
            bookings: bookings.length,
            bookingItems: itemsCount,
            testAccounts: [
                { email: 'admin@test.com', password: 'password123', role: 'admin' },
                { email: 'user@test.com', password: 'password123', role: 'user' },
                { email: 'olena@test.com', password: 'password123', role: 'user' },
            ],
        })
    } catch (error) {
        return Response.json({ error: error.message }, { status: 500 })
    }
}