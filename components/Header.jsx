'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useSession, signOut } from 'next-auth/react'

const navLinks = [
    { href: '/', label: 'Home' },
    { href: '/listings', label: 'Listings' },
    { href: '/about', label: 'About' },
    { href: '/contact', label: 'Contact' },
]

export default function Header() {
    const pathname = usePathname()
    const { data: session, status } = useSession()

    return (
        <header className="bg-emerald-800 text-white py-4 shadow-md">
            <div className="container mx-auto px-4 flex justify-between items-center">

                {/* Logo */}
                <Link href="/" className="text-xl font-bold hover:text-emerald-200 transition">
                    🏡 RentHome
                </Link>

                {/* Nav + Auth */}
                <nav className="flex items-center gap-6">
                    <ul className="flex gap-6">
                        {navLinks.map((link) => {
                            const isActive =
                                link.href === '/'
                                    ? pathname === '/'
                                    : pathname.startsWith(link.href)
                            return (
                                <li key={link.href}>
                                    <Link
                                        href={link.href}
                                        className={`transition ${isActive
                                            ? 'text-emerald-300 font-semibold'
                                            : 'hover:text-emerald-200'
                                            }`}
                                    >
                                        {link.label}
                                    </Link>
                                </li>
                            )
                        })}
                    </ul>

                    {/* Auth block */}
                    {status === 'loading' ? (
                        <span className="text-emerald-300 text-sm">...</span>
                    ) : session ? (
                        <div className="flex items-center gap-3">
                            <Link
                                href="/dashboard"
                                className="text-emerald-200 hover:text-white transition text-sm font-medium"
                            >
                                👤 {session.user.name}
                            </Link>
                            <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${session.user.role === 'admin'
                                    ? 'bg-red-500 text-white'
                                    : 'bg-emerald-600 text-emerald-100'
                                }`}>
                                {session.user.role}
                            </span>
                            <button
                                onClick={() => signOut({ callbackUrl: '/' })}
                                className="bg-emerald-700 hover:bg-emerald-600 px-3 py-1 rounded text-sm transition"
                            >
                                Sign Out
                            </button>
                        </div>
                    ) : (
                        <Link
                            href="/auth/login"
                            className="bg-emerald-700 hover:bg-emerald-600 px-4 py-2 rounded transition text-sm font-medium"
                        >
                            Sign In
                        </Link>
                    )}
                </nav>
            </div>
        </header>
    )
}