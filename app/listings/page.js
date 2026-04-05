import HouseFilter from "@/components/HouseFilter";

export default function ListingsPage() {
    return (
        <div>
            {/* Page hero */}
            <section className="bg-gradient-to-r from-emerald-600 to-emerald-800 text-white py-20">
                <div className="container mx-auto px-4 text-center">
                    <h1 className="text-4xl font-bold mb-2">All Rental Listings</h1>
                    <p className="text-lg opacity-90">Search, filter, and find your perfect home</p>
                </div>
            </section>

            {/* Filter + cards */}
            <section className="py-12 bg-gray-50">
                <div className="container mx-auto px-4">
                    <HouseFilter />
                </div>
            </section>
        </div>
    );
}