import Link from "next/link";
import { houses } from "@/lib/houses";

export const metadata = { title: "Manage Houses" };

export default async function DashboardHousesPage() {
    await new Promise(resolve => setTimeout(resolve, 1000))
    return (
        <div>
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-3xl font-bold text-gray-900">Houses</h1>
                <Link
                    href="/dashboard/houses/new"
                    className="bg-emerald-700 text-white px-5 py-2 rounded hover:bg-emerald-800 transition"
                >
                    + Add House
                </Link>
            </div>

            <div className="bg-white rounded-lg shadow overflow-hidden">
                <table className="w-full">
                    <thead className="bg-gray-50">
                        <tr>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Title</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Type</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Price</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Rooms</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200">
                        {houses.map((house) => (
                            <tr key={house.id} className="hover:bg-gray-50">
                                <td className="px-6 py-4 font-medium text-gray-900">{house.title}</td>
                                <td className="px-6 py-4 text-gray-700">{house.type}</td>
                                <td className="px-6 py-4 text-gray-700">${house.price}</td>
                                <td className="px-6 py-4 text-gray-700">{house.rooms}</td>
                                <td className="px-6 py-4">
                                    {house.isAvailable ? (
                                        <span className="text-xs px-2 py-1 rounded-full bg-emerald-100 text-emerald-700">Available</span>
                                    ) : (
                                        <span className="text-xs px-2 py-1 rounded-full bg-red-100 text-red-700">Taken</span>
                                    )}
                                </td>
                                <td className="px-6 py-4">
                                    <Link
                                        href={`/dashboard/houses/${house.id}`}
                                        className="text-emerald-700 hover:underline text-sm"
                                    >
                                        View
                                    </Link>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}