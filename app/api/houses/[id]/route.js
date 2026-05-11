import { NextResponse } from 'next/server'
import dbConnect from '@/lib/db'
import House from '@/lib/models/House'
import { authorize } from '@/lib/authorize'
import { updateHouseSchema } from '@/lib/validations/house'
import { sanitizeObject } from '@/lib/sanitize'

// GET /api/houses/[id] — public
export async function GET(request, { params }) {
    await dbConnect()
    const { id } = await params
    try {
        const house = await House.findById(id)
        if (!house) {
            return NextResponse.json({ error: 'House not found' }, { status: 404 })
        }
        return NextResponse.json(house)
    } catch {
        return NextResponse.json({ error: 'Invalid ID' }, { status: 400 })
    }
}

// PUT /api/houses/[id] — admin only
export async function PUT(request, { params }) {
    const { error } = await authorize('admin')
    if (error) return error

    await dbConnect()
    const { id } = await params

    try {
        const data = await request.json()

        // Step 1: Validate with zod (partial — all fields optional for PUT)
        const result = updateHouseSchema.safeParse(data)
        if (!result.success) {
            const messages = result.error.errors.map((e) => e.message)
            return NextResponse.json({ errors: messages }, { status: 400 })
        }

        // Step 2: Sanitize
        const sanitized = sanitizeObject(result.data)

        // Step 3: Update
        const house = await House.findByIdAndUpdate(id, sanitized, {
            new: true,
            runValidators: true,
        })

        if (!house) {
            return NextResponse.json({ error: 'House not found' }, { status: 404 })
        }

        return NextResponse.json(house)
    } catch (err) {
        if (err.name === 'ValidationError') {
            const messages = Object.values(err.errors).map((e) => e.message)
            return NextResponse.json({ error: messages.join(', ') }, { status: 400 })
        }
        return NextResponse.json({ error: 'Invalid ID' }, { status: 400 })
    }
}

// DELETE /api/houses/[id] — admin only
export async function DELETE(request, { params }) {
    const { error } = await authorize('admin')
    if (error) return error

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
    } catch {
        return NextResponse.json({ error: 'Invalid ID' }, { status: 400 })
    }
}