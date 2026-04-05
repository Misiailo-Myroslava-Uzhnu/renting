'use client'
import { useState } from 'react'
import HouseCard from './HouseCard'

// All rental listings data — adapt to your own entries!
const allListings = [
    {
        id: 1,
        title: "Cozy Studio in City Center",
        type: "Studio",
        address: "12 Shevchenka St, Uzhhorod",
        price: 350,
        rooms: 1,
        description: "Bright, fully furnished studio with Wi-Fi and parking included.",
        isAvailable: true,
    },
    {
        id: 2,
        title: "Spacious Family House",
        type: "House",
        address: "5 Lesi Ukrainky Ave, Uzhhorod",
        price: 700,
        rooms: 4,
        description: "Large house with a private garden, garage, and modern kitchen.",
        isAvailable: true,
    },
    {
        id: 3,
        title: "Modern 2-Room Apartment",
        type: "Apartment",
        address: "88 Nezalezhnosti Blvd, Uzhhorod",
        price: 480,
        rooms: 2,
        description: "Renovated apartment on the 5th floor with city view and new appliances.",
        isAvailable: false,
    },
    {
        id: 4,
        title: "Luxury Villa with Pool",
        type: "Villa",
        address: "3 Prykarpatska St, Uzhhorod",
        price: 1500,
        rooms: 6,
        description: "Stunning villa with a private pool, home cinema, and landscaped garden.",
        isAvailable: true,
    },
    {
        id: 5,
        title: "Budget Studio near University",
        type: "Studio",
        address: "21 Universytetska St, Uzhhorod",
        price: 220,
        rooms: 1,
        description: "Affordable and clean studio, ideal for students. All utilities included.",
        isAvailable: true,
    },
    {
        id: 6,
        title: "Quiet Suburban House",
        type: "House",
        address: "7 Lisova St, Uzhhorod",
        price: 600,
        rooms: 3,
        description: "Peaceful house on a quiet street with a big backyard and two bathrooms.",
        isAvailable: false,
    },
    {
        id: 7,
        title: "Central 3-Room Apartment",
        type: "Apartment",
        address: "14 Koriatovycha Sq, Uzhhorod",
        price: 550,
        rooms: 3,
        description: "Bright and spacious apartment in the heart of the city, near shops and cafes.",
        isAvailable: true,
    },
    {
        id: 8,
        title: "Countryside Villa",
        type: "Villa",
        address: "2 Sadova St, Nevytske",
        price: 1100,
        rooms: 5,
        description: "Charming villa surrounded by nature, with a terrace, BBQ area, and mountain views.",
        isAvailable: true,
    },
]

// Extract unique property types for filter buttons
const types = ["All", ...new Set(allListings.map(item => item.type))]

export default function HouseFilter() {
    // State for search, active type filter, and availability toggle
    const [search, setSearch] = useState('')
    const [activeType, setActiveType] = useState('All')
    const [showAvailableOnly, setShowAvailableOnly] = useState(false)

    // Filtering logic — runs on every render when state changes
    const filteredListings = allListings.filter(item => {
        const matchesSearch =
            item.title.toLowerCase().includes(search.toLowerCase()) ||
            item.address.toLowerCase().includes(search.toLowerCase())
        const matchesType = activeType === 'All' || item.type === activeType
        const matchesAvailability = !showAvailableOnly || item.isAvailable
        return matchesSearch && matchesType && matchesAvailability
    })

    return (
        <div>
            {/* Search input */}
            <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search by title or address..."
                className="w-full px-4 py-3 border border-gray-300 rounded-lg mb-6 focus:outline-none focus:border-emerald-500 text-gray-900"
            />

            {/* Type filter buttons */}
            <div className="flex flex-wrap gap-2 mb-4">
                {types.map(type => (
                    <button
                        key={type}
                        onClick={() => setActiveType(type)}
                        className={`px-4 py-2 rounded-lg font-medium transition cursor-pointer ${activeType === type
                                ? 'bg-emerald-700 text-white'
                                : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                            }`}
                    >
                        {type}
                    </button>
                ))}
            </div>

            {/* Availability checkbox */}
            <label className="flex items-center gap-2 mb-6 cursor-pointer">
                <input
                    type="checkbox"
                    checked={showAvailableOnly}
                    onChange={(e) => setShowAvailableOnly(e.target.checked)}
                    className="w-4 h-4 accent-emerald-600"
                />
                <span className="text-gray-700">Show available only</span>
            </label>

            {/* Results count */}
            <p className="text-sm text-gray-500 mb-4">
                Found: <strong>{filteredListings.length}</strong> of {allListings.length} listings
            </p>

            {/* Cards grid or empty message */}
            {filteredListings.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {filteredListings.map(listing => (
                        <HouseCard key={listing.id} {...listing} />
                    ))}
                </div>
            ) : (
                <p className="text-center py-12 text-gray-400 text-lg">
                    😕 No listings found. Try a different search or filter.
                </p>
            )}
        </div>
    )
}