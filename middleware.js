import { NextResponse } from 'next/server'
import { getToken } from 'next-auth/jwt'

export async function middleware(request) {
    // Read JWT token from cookie
    const token = await getToken({
        req: request,
        secret: process.env.NEXTAUTH_SECRET,
    })

    // No token → redirect to login page
    if (!token) {
        const loginUrl = new URL('/auth/login', request.url)
        // Remember where the user wanted to go
        loginUrl.searchParams.set('callbackUrl', request.url)
        return NextResponse.redirect(loginUrl)
    }

    // Token valid → allow request through
    return NextResponse.next()
}

// Only protect /dashboard and all its sub-routes
export const config = {
    matcher: ['/dashboard/:path*'],
}