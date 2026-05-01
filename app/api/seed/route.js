import dbConnect from '@/lib/db'
import House from '@/lib/models/House'
import User from '@/lib/models/User'
import bcrypt from 'bcryptjs'

const initialHouses = [
    {
        title: 'Cozy Studio in City Center',
        type: 'Studio',
        address: '12 Shevchenka St, Uzhhorod',
        price: 350,
        rooms: 1,
        description: 'Bright, fully furnished studio with Wi-Fi, all utilities, and parking included.',
        isAvailable: true,
    },
    {
        title: 'Spacious Family House',
        type: 'House',
        address: '5 Lesi Ukrainky Ave, Uzhhorod',
        price: 700,
        rooms: 4,
        description: 'Large house with a private garden, garage, and modern kitchen.',
        isAvailable: true,
    },
    {
        title: 'Modern 2-Room Apartment',
        type: 'Apartment',
        address: '88 Nezalezhnosti Blvd, Uzhhorod',
        price: 480,
        rooms: 2,
        description: 'Renovated apartment on the 5th floor with a great city view.',
        isAvailable: false,
    },
    {
        title: 'Luxury Villa with Pool',
        type: 'Villa',
        address: '3 Prykarpatska St, Uzhhorod',
        price: 1500,
        rooms: 6,
        description: 'Stunning villa with a private pool, home cinema, and landscaped garden.',
        isAvailable: true,
    },
    {
        title: 'Budget Studio near University',
        type: 'Studio',
        address: '21 Universytetska St, Uzhhorod',
        price: 220,
        rooms: 1,
        description: 'Affordable and clean studio, ideal for students.',
        isAvailable: true,
    },
    {
        title: 'Quiet Suburban House',
        type: 'House',
        address: '7 Lisova St, Uzhhorod',
        price: 600,
        rooms: 3,
        description: 'Peaceful house on a quiet street with a large backyard.',
        isAvailable: false,
    },
    {
        title: 'Central 3-Room Apartment',
        type: 'Apartment',
        address: '14 Koriatovycha Sq, Uzhhorod',
        price: 550,
        rooms: 3,
        description: 'Bright and spacious apartment in the heart of the city.',
        isAvailable: true,
    },
    {
        title: 'Countryside Villa',
        type: 'Villa',
        address: '2 Sadova St, Nevytske',
        price: 1100,
        rooms: 5,
        description: 'Charming villa surrounded by nature, with a terrace and mountain views.',
        isAvailable: true,
    },
]

export async function GET() {
    try {
        await dbConnect()

        // Seed houses
        await House.deleteMany({})
        const houses = await House.insertMany(initialHouses)

        // Seed test users
        await User.deleteMany({})
        const hashedPassword = await bcrypt.hash('password123', 10)

        const users = await User.insertMany([
            {
                name: 'Admin User',
                email: 'admin@test.com',
                password: hashedPassword,
                role: 'admin',
            },
            {
                name: 'Regular User',
                email: 'user@test.com',
                password: hashedPassword,
                role: 'user',
            },
        ])

        return Response.json({
            message: 'Database seeded successfully',
            houses: houses.length,
            users: users.length,
            testAccounts: [
                { email: 'admin@test.com', password: 'password123', role: 'admin' },
                { email: 'user@test.com', password: 'password123', role: 'user' },
            ],
        })
    } catch (error) {
        return Response.json({ error: error.message }, { status: 500 })
    }
}