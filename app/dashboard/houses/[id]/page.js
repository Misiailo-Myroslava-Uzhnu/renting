import Link from "next/link";
import { notFound } from "next/navigation";
import { getHouseById } from "@/lib/houses";

export default async function DashboardHouseDetailPage({ params }) {
    const { id } = await params;
    const house = getHouseById(id);

    if (!house) notFound();

    return (
        <div>
            <Link href="/dashboard/houses" className="text-emerald-700 hover:underline mb-4 inline-block text-sm">
                ← Back to Houses
            </Link>

            <div className="bg-white rounded-lg shadow p-8">
                <div className="flex justify-between items-start mb-6">
                    <div className="flex items-center gap-4">
                        <span className="text-5xl">
                            {house.type === "House" ? "🏡" : house.type === "Studio" ? "🏙️" : house.type === "Villa" ? "🏰" : "🏢"}
                        </span>
                        <h1 className="text-3xl font-bold text-gray-900">{house.title}</h1>
                    </div>
                    <div className="flex gap-2">
                        <button className="bg-emerald-700 text-white px-4 py-2 rounded hover:bg-emerald-800 text-sm">
                            Edit
                        </button>
                        <button className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700 text-sm">
                            Delete
                        </button>
                    </div>
                </div>

                <div className="grid grid-cols-2 gap-6 mb-6">
                    <div>
                        <h3 className="text-gray-500 text-xs font-bold uppercase mb-1">Type</h3>
                        <p className="text-gray-900">{house.type}</p>
                    </div>
                    <div>
                        <h3 className="text-gray-500 text-xs font-bold uppercase mb-1">Address</h3>
                        <p className="text-gray-900">{house.address}</p>
                    </div>
                    <div>
                        <h3 className="text-gray-500 text-xs font-bold uppercase mb-1">Price</h3>
                        <p className="text-gray-900 font-bold text-emerald-700">${house.price} / month</p>
                    </div>
                    <div>
                        <h3 className="text-gray-500 text-xs font-bold uppercase mb-1">Rooms</h3>
                        <p className="text-gray-900">{house.rooms}</p>
                    </div>
                    <div>
                        <h3 className="text-gray-500 text-xs font-bold uppercase mb-1">Availability</h3>
                        {house.isAvailable ? (
                            <span className="text-emerald-600 font-semibold">Available</span>
                        ) : (
                            <span className="text-red-600 font-semibold">Taken</span>
                        )}
                    </div>
                </div>

                <div>
                    <h3 className="text-gray-500 text-xs font-bold uppercase mb-2">Description</h3>
                    <p className="text-gray-700 leading-relaxed">{house.description}</p>
                </div>
            </div>
        </div>
    );
}