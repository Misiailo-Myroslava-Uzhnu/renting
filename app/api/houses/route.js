import { NextResponse } from 'next/server'
import dbConnect from '@/lib/db'
import House from '@/lib/models/House'

// GET /api/houses
// GET /api/houses?type=Studio
// GET /api/houses?search=villa
// GET /api/houses?available=true
export async function GET(request) {
    await dbConnect()

    const { searchParams } = new URL(request.url)
    const type = searchParams.get('type')
    const search = searchParams.get('search')
    const available = searchParams.get('available')

    // Build Mongoose filter object
    const filter = {}

    if (type && type !== 'All') {
        filter.type = type
    }

    if (search) {
        // Case-insensitive search in title and address
        filter.$or = [
            { title: { $regex: search, $options: 'i' } },
            { address: { $regex: search, $options: 'i' } },
        ]
    }

    if (available === 'true') {
        filter.isAvailable = true
    }

    const houses = await House.find(filter).sort({ createdAt: -1 })
    return NextResponse.json(houses)
}

// POST /api/houses
export async function POST(request) {
    await dbConnect()
    try {
        const body = await request.json()
        const house = await House.create(body)
        return NextResponse.json(house, { status: 201 })
    } catch (error) {
        if (error.name === 'ValidationError') {
            const messages = Object.values(error.errors).map((e) => e.message)
            return NextResponse.json({ error: messages.join(', ') }, { status: 400 })
        }
        return NextResponse.json({ error: 'Server error' }, { status: 500 })
    }
}