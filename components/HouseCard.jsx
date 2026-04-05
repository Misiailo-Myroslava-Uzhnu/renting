// Server Component with a Client "island"
import Link from "next/link";
import FavoriteButton from "./FavoriteButton";

export default function HouseCard({ id, title, type, address, price, rooms, description, isAvailable = true }) {
    return (
        <div className={`bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition ${!isAvailable ? 'opacity-60' : ''}`}>

            <div className="h-28 bg-emerald-100 flex items-center justify-center">
                <span className="text-5xl">
                    {type === "House" ? "🏡" : type === "Studio" ? "🏙️" : type === "Villa" ? "🏰" : "🏢"}
                </span>
            </div>

            <div className="p-4">
                <div className="flex justify-between items-start mb-2">
                    <h3 className="text-lg font-semibold text-gray-900">{title}</h3>
                    <div className="flex items-center gap-2">
                        {id && <FavoriteButton houseId={id} />}
                        {isAvailable ? (
                            <span className="text-xs px-2 py-1 rounded-full bg-emerald-100 text-emerald-700 font-medium">
                                Available
                            </span>
                        ) : (
                            <span className="text-xs px-2 py-1 rounded-full bg-red-100 text-red-700 font-medium">
                                Taken
                            </span>
                        )}
                    </div>
                </div>

                <p className="text-sm text-gray-500 mb-1">🏷️ {type}</p>
                <p className="text-sm text-gray-500 mb-1">📍 {address}</p>
                <p className="text-sm text-gray-500 mb-3">🛏️ {rooms} {rooms === 1 ? "room" : "rooms"}</p>
                <p className="text-gray-600 text-sm mb-4 line-clamp-2">{description}</p>

                <div className="flex justify-between items-center">
                    <span className="text-emerald-700 font-bold text-lg">${price} / month</span>
                    {id && (
                        <Link
                            href={`/listings/${id}`}
                            className="text-sm text-emerald-700 hover:text-emerald-900 font-medium"
                        >
                            View Details →
                        </Link>
                    )}
                </div>
            </div>
        </div>
    );
}