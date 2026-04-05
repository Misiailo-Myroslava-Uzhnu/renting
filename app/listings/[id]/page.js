import Link from "next/link";
import { notFound } from "next/navigation";
import { getHouseById } from "@/lib/houses";
import FavoriteButton from "@/components/FavoriteButton";

// Dynamic metadata — tab title shows the listing name
export async function generateMetadata({ params }) {
    const { id } = await params;
    const house = getHouseById(id);
    if (!house) return { title: "Not Found" };
    return {
        title: house.title,
        description: house.description,
    };
}

export default async function ListingDetailPage({ params }) {
    const { id } = await params;
    const house = getHouseById(id);

    // If no listing exists with this ID, show the 404 page
    if (!house) {
        notFound();
    }

    return (
        <div>
            {/* Page header */}
            <section style={{ background: 'linear-gradient(to right, #065f46, #059669)' }} className="text-white py-12">
                <div className="container mx-auto px-4">
                    <Link href="/listings" className="text-emerald-200 hover:text-white transition text-sm">
                        ← Back to Listings
                    </Link>
                    <div className="mt-4 flex items-center gap-6">
                        <span className="text-7xl">
                            {house.type === "House" ? "🏡" : house.type === "Studio" ? "🏙️" : house.type === "Villa" ? "🏰" : "🏢"}
                        </span>
                        <div>
                            <div className="flex items-center gap-3">
                                <h1 className="text-4xl font-bold">{house.title}</h1>
                                <FavoriteButton houseId={house.id} />
                            </div>
                            <span className="text-emerald-200">{house.type}</span>
                        </div>
                    </div>
                </div>
            </section>

            {/* Listing details */}
            <section className="py-12">
                <div className="container mx-auto px-4">
                    <div className="bg-white rounded-xl shadow-md p-8 max-w-2xl">

                        {/* Key fields grid */}
                        <div className="grid grid-cols-2 gap-6 mb-6">
                            <div>
                                <h3 className="text-gray-500 text-xs font-bold uppercase mb-1">Price</h3>
                                <p className="text-2xl font-bold text-emerald-700">${house.price} / month</p>
                            </div>
                            <div>
                                <h3 className="text-gray-500 text-xs font-bold uppercase mb-1">Availability</h3>
                                {house.isAvailable ? (
                                    <span className="text-emerald-600 font-semibold">✅ Available</span>
                                ) : (
                                    <span className="text-red-600 font-semibold">❌ Currently Taken</span>
                                )}
                            </div>
                            <div>
                                <h3 className="text-gray-500 text-xs font-bold uppercase mb-1">Address</h3>
                                <p className="text-gray-800">📍 {house.address}</p>
                            </div>
                            <div>
                                <h3 className="text-gray-500 text-xs font-bold uppercase mb-1">Rooms</h3>
                                <p className="text-gray-800">🛏️ {house.rooms} {house.rooms === 1 ? "room" : "rooms"}</p>
                            </div>
                        </div>

                        {/* Description */}
                        <div>
                            <h3 className="text-gray-500 text-xs font-bold uppercase mb-2">Description</h3>
                            <p className="text-gray-700 leading-relaxed">{house.description}</p>
                        </div>

                    </div>
                </div>
            </section>
        </div>
    );
}