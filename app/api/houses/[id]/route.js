import { NextResponse } from 'next/server'
import { getHouseById, updateHouse, deleteHouse } from '@/lib/houses'

// GET /api/houses/[id] — get a single house by ID
export async function GET(request, { params }) {
    const { id } = await params
    const house = getHouseById(id)

    if (!house) {
        return NextResponse.json(
            { error: 'House not found' },
            { status: 404 }
        )
    }

    return NextResponse.json(house)
}

// PUT /api/houses/[id] — update a house
export async function PUT(request, { params }) {
    const { id } = await params
    try {
        const body = await request.json()

        if (!body.title || !body.type || !body.price || !body.rooms) {
            return NextResponse.json(
                { error: 'Fields title, type, price, and rooms are required' },
                { status: 400 }
            )
        }

        const updated = updateHouse(id, body)

        if (!updated) {
            return NextResponse.json(
                { error: 'House not found' },
                { status: 404 }
            )
        }

        return NextResponse.json(updated)
    } catch (error) {
        return NextResponse.json(
            { error: 'Invalid JSON body' },
            { status: 400 }
        )
    }
}

// DELETE /api/houses/[id] — delete a house
export async function DELETE(request, { params }) {
    const { id } = await params
    const deleted = deleteHouse(id)

    if (!deleted) {
        return NextResponse.json(
            { error: 'House not found' },
            { status: 404 }
        )
    }

    return NextResponse.json({
        message: `House "${deleted.title}" has been deleted`,
        deleted
    })
}