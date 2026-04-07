import { NextResponse } from 'next/server'

export async function GET() {
    return NextResponse.json({
        message: 'API працює! RentHome — сервіс оренди будинків',
        timestamp: new Date().toISOString()
    })
}