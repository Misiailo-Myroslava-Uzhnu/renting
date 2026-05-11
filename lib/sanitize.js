/**
 * Removes all HTML tags from a string.
 * Prevents HTML/script injection from being stored in the database.
 */
export function stripHtml(str) {
    if (typeof str !== 'string') return str
    return str.replace(/<[^>]*>/g, '').trim()
}

/**
 * Sanitizes all string fields in an object.
 * Non-string values (numbers, booleans) are left untouched.
 */
export function sanitizeObject(obj) {
    const sanitized = {}
    for (const [key, value] of Object.entries(obj)) {
        sanitized[key] = typeof value === 'string' ? stripHtml(value) : value
    }
    return sanitized
}