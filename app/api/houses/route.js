import { NextResponse } from 'next/server'
import { houses, addHouse } from '@/lib/houses'

// GET /api/houses — list with optional filtering
export async function GET(request) {
    const { searchParams } = new URL(request.url)
    const type = searchParams.get('type')
    const search = searchParams.get('search')
    const available = searchParams.get('available')

    let result = [...houses]

    // Filter by property type
    if (type && type !== 'All') {
        result = result.filter(house => house.type === type)
    }

    // Search by title or address
    if (search) {
        result = result.filter(house =>
            house.title.toLowerCase().includes(search.toLowerCase()) ||
            house.address.toLowerCase().includes(search.toLowerCase())
        )
    }

    // Filter by availability
    if (available === 'true') {
        result = result.filter(house => house.isAvailable)
    }

    return NextResponse.json(result)
}

// POST /api/houses — create a new house listing
export async function POST(request) {
    try {
        const body = await request.json()

        // Validate required fields
        if (!body.title || !body.type || !body.price || !body.rooms) {
            return NextResponse.json(
                { error: 'Fields title, type, price, and rooms are required' },
                { status: 400 }
            )
        }

        if (typeof Number(body.price) !== 'number' || Number(body.price) <= 0) {
            return NextResponse.json(
                { error: 'Price must be a positive number' },
                { status: 400 }
            )
        }

        if (Number(body.rooms) < 1) {
            return NextResponse.json(
                { error: 'Rooms must be at least 1' },
                { status: 400 }
            )
        }

        const newHouse = addHouse(body)
        return NextResponse.json(newHouse, { status: 201 })
    } catch (error) {
        return NextResponse.json(
            { error: 'Invalid JSON body' },
            { status: 400 }
        )
    }
}