import { NextResponse } from 'next/server'
import dbConnect from '@/lib/db'
import House from '@/lib/models/House'

// GET /api/houses/[id]
export async function GET(request, { params }) {
    await dbConnect()
    const { id } = await params
    try {
        const house = await House.findById(id)
        if (!house) {
            return NextResponse.json({ error: 'House not found' }, { status: 404 })
        }
        return NextResponse.json(house)
    } catch (error) {
        return NextResponse.json({ error: 'Invalid ID' }, { status: 400 })
    }
}

// PUT /api/houses/[id]
export async function PUT(request, { params }) {
    await dbConnect()
    const { id } = await params
    try {
        const body = await request.json()
        const house = await House.findByIdAndUpdate(id, body, {
            new: true,            // return the updated document
            runValidators: true,  // enforce schema validation on update
        })
        if (!house) {
            return NextResponse.json({ error: 'House not found' }, { status: 404 })
        }
        return NextResponse.json(house)
    } catch (error) {
        if (error.name === 'ValidationError') {
            const messages = Object.values(error.errors).map((e) => e.message)
            return NextResponse.json({ error: messages.join(', ') }, { status: 400 })
        }
        return NextResponse.json({ error: 'Invalid ID' }, { status: 400 })
    }
}

// DELETE /api/houses/[id]
export async function DELETE(request, { params }) {
    await dbConnect()
    const { id } = await params
    try {
        const house = await House.findByIdAndDelete(id)
        if (!house) {
            return NextResponse.json({ error: 'House not found' }, { status: 404 })
        }
        return NextResponse.json({
            message: `House "${house.title}" has been deleted`,
            deleted: house,
        })
    } catch (error) {
        return NextResponse.json({ error: 'Invalid ID' }, { status: 400 })
    }
}