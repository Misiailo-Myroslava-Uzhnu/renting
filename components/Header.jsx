'use client'
import Link from "next/link";
import { usePathname } from "next/navigation";

const navLinks = [
    { href: "/", label: "Home" },
    { href: "/listings", label: "Listings" },
    { href: "/about", label: "About" },
    { href: "/contact", label: "Contact" },
    { href: "/dashboard", label: "Dashboard" },
];

export default function Header() {
    const pathname = usePathname();

    return (
        <header className="bg-emerald-800 text-white py-4">
            <div className="container mx-auto px-4 flex justify-between items-center">
                <Link href="/" className="text-xl font-bold hover:text-emerald-200 transition">
                    🏠 RentHome
                </Link>
                <nav>
                    <ul className="flex gap-6">
                        {navLinks.map((link) => {
                            // For "/" match exactly; for others match start (so /listings/1 also highlights "Listings")
                            const isActive =
                                link.href === "/"
                                    ? pathname === "/"
                                    : pathname.startsWith(link.href);

                            return (
                                <li key={link.href}>
                                    <Link
                                        href={link.href}
                                        className={`transition ${isActive
                                                ? "text-emerald-300 font-semibold underline underline-offset-4"
                                                : "hover:text-emerald-200"
                                            }`}
                                    >
                                        {link.label}
                                    </Link>
                                </li>
                            );
                        })}
                    </ul>
                </nav>
            </div>
        </header>
    );
}