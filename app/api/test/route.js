import dbConnect from '@/lib/db'
import { NextResponse } from 'next/server'

export async function GET() {
    try {
        await dbConnect()
        return NextResponse.json({
            message: 'MongoDB connected! RentHome is ready.',
            status: 'ok',
            timestamp: new Date().toISOString()
        })
    } catch (error) {
        return NextResponse.json({
            message: 'MongoDB connection failed',
            error: error.message,
        }, { status: 500 })
    }
}