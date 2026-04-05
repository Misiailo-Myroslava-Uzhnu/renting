'use client'
import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function NewHousePage() {
    const router = useRouter();
    const [formData, setFormData] = useState({
        title: "",
        type: "",
        address: "",
        price: "",
        rooms: "",
        description: "",
        isAvailable: true,
    });

    const handleChange = (e) => {
        const value = e.target.type === "checkbox" ? e.target.checked : e.target.value;
        setFormData({ ...formData, [e.target.name]: value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log("New house data:", formData);
        // In later weeks, this will save to a database.
        // For now, just redirect back to the houses list.
        router.push("/dashboard/houses");
    };

    return (
        <div>
            <Link href="/dashboard/houses" className="text-emerald-700 hover:underline mb-4 inline-block text-sm">
                ← Back to Houses
            </Link>

            <div className="bg-white rounded-lg shadow p-8">
                <h1 className="text-3xl font-bold mb-6 text-gray-900">Add New House</h1>

                <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                        <div>
                            <label className="block text-gray-700 font-semibold mb-1">Title *</label>
                            <input type="text" name="title" value={formData.title} onChange={handleChange} required
                                className="w-full px-4 py-2 border rounded focus:outline-none focus:border-emerald-500" />
                        </div>

                        <div>
                            <label className="block text-gray-700 font-semibold mb-1">Type *</label>
                            <select name="type" value={formData.type} onChange={handleChange} required
                                className="w-full px-4 py-2 border rounded focus:outline-none focus:border-emerald-500">
                                <option value="">Select type...</option>
                                <option value="Apartment">Apartment</option>
                                <option value="House">House</option>
                                <option value="Studio">Studio</option>
                                <option value="Villa">Villa</option>
                            </select>
                        </div>

                        <div className="md:col-span-2">
                            <label className="block text-gray-700 font-semibold mb-1">Address *</label>
                            <input type="text" name="address" value={formData.address} onChange={handleChange} required
                                className="w-full px-4 py-2 border rounded focus:outline-none focus:border-emerald-500" />
                        </div>

                        <div>
                            <label className="block text-gray-700 font-semibold mb-1">Price ($/month) *</label>
                            <input type="number" name="price" value={formData.price} onChange={handleChange} required min="1"
                                className="w-full px-4 py-2 border rounded focus:outline-none focus:border-emerald-500" />
                        </div>

                        <div>
                            <label className="block text-gray-700 font-semibold mb-1">Number of Rooms *</label>
                            <input type="number" name="rooms" value={formData.rooms} onChange={handleChange} required min="1"
                                className="w-full px-4 py-2 border rounded focus:outline-none focus:border-emerald-500" />
                        </div>

                    </div>

                    <div>
                        <label className="block text-gray-700 font-semibold mb-1">Description</label>
                        <textarea name="description" value={formData.description} onChange={handleChange} rows="4"
                            className="w-full px-4 py-2 border rounded focus:outline-none focus:border-emerald-500" />
                    </div>

                    <label className="flex items-center gap-2 cursor-pointer">
                        <input type="checkbox" name="isAvailable" checked={formData.isAvailable} onChange={handleChange}
                            className="w-4 h-4 accent-emerald-600" />
                        <span className="text-gray-700 font-semibold">Available for rent</span>
                    </label>

                    <div className="flex gap-4">
                        <button type="submit"
                            className="bg-emerald-700 text-white px-6 py-3 rounded hover:bg-emerald-800 font-semibold">
                            Create Listing
                        </button>
                        <Link href="/dashboard/houses"
                            className="bg-gray-200 text-gray-700 px-6 py-3 rounded hover:bg-gray-300 font-semibold inline-block">
                            Cancel
                        </Link>
                    </div>
                </form>
            </div>
        </div>
    );
}