'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useSession } from 'next-auth/react'

export default function DashboardShell({ children }) {
    const pathname = usePathname()
    const { data: session } = useSession()
    const isAdmin = session?.user?.role === 'admin'

    const navLinks = [
        { href: '/dashboard', label: '📊 Overview' },
        { href: '/dashboard/houses', label: '🏡 Houses' },
        { href: '/dashboard/bookings', label: '📋 Bookings' },   // ← NEW
        // Show "Users" only for admin
        ...(isAdmin ? [{ href: '/dashboard/users', label: '👥 Users' }] : []),
    ]

    return (
        <div className="flex min-h-screen">
            {/* Sidebar */}
            <aside className="w-64 bg-gray-800 text-white p-6 flex-shrink-0">
                <h2 className="text-lg font-bold mb-6 text-emerald-400">Dashboard</h2>
                <nav>
                    <ul className="space-y-2">
                        {navLinks.map((link) => {
                            const isActive =
                                link.href === '/dashboard'
                                    ? pathname === '/dashboard'
                                    : pathname.startsWith(link.href)
                            return (
                                <li key={link.href}>
                                    <Link
                                        href={link.href}
                                        className={`block px-4 py-2 rounded transition-colors ${isActive
                                            ? 'bg-emerald-700 text-white'
                                            : 'text-gray-300 hover:bg-gray-700'
                                            }`}
                                    >
                                        {link.label}
                                    </Link>
                                </li>
                            )
                        })}
                    </ul>
                </nav>
            </aside>

            {/* Main content */}
            <main className="flex-1 p-8 bg-gray-50">
                {children}
            </main>
        </div>
    )
}