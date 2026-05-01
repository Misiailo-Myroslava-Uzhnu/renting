import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'

/**
 * Checks authentication and optionally role.
 * @param {string|null} requiredRole — 'admin', 'user', or null (any authenticated user)
 * @returns {{ session, error }} — session object, or error Response
 */
export async function authorize(requiredRole = null) {
    const session = await getServerSession(authOptions)

    // Not authenticated
    if (!session) {
        return {
            session: null,
            error: Response.json(
                { error: 'Authentication required' },
                { status: 401 }
            ),
        }
    }

    // Role check (if required)
    if (requiredRole && session.user.role !== requiredRole) {
        return {
            session: null,
            error: Response.json(
                { error: `Required role: ${requiredRole}` },
                { status: 403 }
            ),
        }
    }

    return { session, error: null }
}