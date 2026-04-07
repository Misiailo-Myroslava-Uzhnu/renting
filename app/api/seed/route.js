import dbConnect from '@/lib/db'
import House from '@/lib/models/House'

const initialHouses = [
    {
        title: 'Cozy Studio in City Center',
        type: 'Studio',
        address: '12 Shevchenka St, Uzhhorod',
        price: 350,
        rooms: 1,
        description: 'Bright, fully furnished studio with Wi-Fi, all utilities, and parking included. Great location near shops and public transport.',
        isAvailable: true,
    },
    {
        title: 'Spacious Family House',
        type: 'House',
        address: '5 Lesi Ukrainky Ave, Uzhhorod',
        price: 700,
        rooms: 4,
        description: 'Large house with a private garden, garage, and modern kitchen. Perfect for families. Quiet neighborhood.',
        isAvailable: true,
    },
    {
        title: 'Modern 2-Room Apartment',
        type: 'Apartment',
        address: '88 Nezalezhnosti Blvd, Uzhhorod',
        price: 480,
        rooms: 2,
        description: 'Renovated apartment on the 5th floor with a great city view and brand new appliances.',
        isAvailable: false,
    },
    {
        title: 'Luxury Villa with Pool',
        type: 'Villa',
        address: '3 Prykarpatska St, Uzhhorod',
        price: 1500,
        rooms: 6,
        description: 'Stunning villa with a private pool, home cinema, and landscaped garden. The ultimate luxury rental.',
        isAvailable: true,
    },
    {
        title: 'Budget Studio near University',
        type: 'Studio',
        address: '21 Universytetska St, Uzhhorod',
        price: 220,
        rooms: 1,
        description: 'Affordable and clean studio, ideal for students. All utilities included. 5-minute walk to the university.',
        isAvailable: true,
    },
    {
        title: 'Quiet Suburban House',
        type: 'House',
        address: '7 Lisova St, Uzhhorod',
        price: 600,
        rooms: 3,
        description: 'Peaceful house on a quiet street with a large backyard and two full bathrooms.',
        isAvailable: false,
    },
    {
        title: 'Central 3-Room Apartment',
        type: 'Apartment',
        address: '14 Koriatovycha Sq, Uzhhorod',
        price: 550,
        rooms: 3,
        description: 'Bright and spacious apartment in the heart of the city, near shops, cafes, and transport.',
        isAvailable: true,
    },
    {
        title: 'Countryside Villa',
        type: 'Villa',
        address: '2 Sadova St, Nevytske',
        price: 1100,
        rooms: 5,
        description: 'Charming villa surrounded by nature, with a terrace, BBQ area, and mountain views.',
        isAvailable: true,
    },
]

export async function GET() {
    try {
        await dbConnect()
        await House.deleteMany({})
        const houses = await House.create(initialHouses)
        return Response.json({
            message: `Database seeded: ${houses.length} houses created`,
            houses,
        })
    } catch (error) {
        return Response.json({ error: error.message }, { status: 500 })
    }
}