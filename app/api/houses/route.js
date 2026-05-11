import { NextResponse } from 'next/server'
import dbConnect from '@/lib/db'
import House from '@/lib/models/House'
import { authorize } from '@/lib/authorize'
import { createHouseSchema } from '@/lib/validations/house'
import { sanitizeObject } from '@/lib/sanitize'

// GET /api/houses — public
export async function GET(request) {
    await dbConnect()

    const { searchParams } = new URL(request.url)
    const type = searchParams.get('type')
    const search = searchParams.get('search')
    const available = searchParams.get('available')

    const filter = {}

    if (type && type !== 'All') {
        filter.type = type
    }

    if (search) {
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

// POST /api/houses — admin only
export async function POST(request) {
    const { error } = await authorize('admin')
    if (error) return error

    await dbConnect()

    try {
        const data = await request.json()

        // Step 1: Validate with zod
        const result = createHouseSchema.safeParse(data)
        if (!result.success) {
            const messages = result.error.errors.map((e) => e.message)
            return NextResponse.json({ errors: messages }, { status: 400 })
        }

        // Step 2: Sanitize — strip HTML from all string fields
        const sanitized = sanitizeObject(result.data)

        // Step 3: Save validated + sanitized data to DB
        const house = await House.create(sanitized)
        return NextResponse.json(house, { status: 201 })
    } catch (err) {
        if (err instanceof SyntaxError) {
            return NextResponse.json(
                { error: 'Invalid JSON body' },
                { status: 400 }
            )
        }
        return NextResponse.json({ error: 'Server error' }, { status: 500 })
    }
}