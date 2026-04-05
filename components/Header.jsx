// Header component — site navigation
import Link from "next/link";

export default function Header() {
    return (
        <header className="bg-emerald-800 text-white py-4">
            <div className="container mx-auto px-4 flex justify-between items-center">
                <Link href="/" className="text-xl font-bold hover:text-emerald-200 transition">
                    🏠 RentHome
                </Link>
                <nav>
                    <ul className="flex gap-6">
                        <li>
                            <Link href="/" className="hover:text-emerald-200 transition">
                                Home
                            </Link>
                        </li>
                        <li>
                            <Link href="/listings" className="hover:text-emerald-200 transition">
                                Listings
                            </Link>
                        </li>
                        <li>
                            <Link href="/about" className="hover:text-emerald-200 transition">
                                About
                            </Link>
                        </li>
                    </ul>
                </nav>
            </div>
        </header>
    );
}