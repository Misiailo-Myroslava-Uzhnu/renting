'use client'
import { useState } from 'react'
import HouseCard from './HouseCard'
import { houses, getTypes } from '@/lib/houses'   // ← import from shared file

const types = getTypes()

export default function HouseFilter() {
    // State for search, active type filter, and availability toggle
    const [search, setSearch] = useState('')
    const [activeType, setActiveType] = useState('All')
    const [showAvailableOnly, setShowAvailableOnly] = useState(false)

    // Filtering logic — runs on every render when state changes
    const filteredListings = houses.filter(item => {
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
                Found: <strong>{filteredListings.length}</strong> of {houses.length} listings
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