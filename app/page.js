import HouseCard from "@/components/HouseCard";

// Sample featured listings for the homepage
const featuredListings = [
  {
    id: 1,
    title: "Cozy Studio in City Center",
    type: "Studio",
    address: "12 Shevchenka St, Uzhhorod",
    price: 350,
    rooms: 1,
    description: "A bright, fully furnished studio with Wi-Fi, all utilities, and parking included.",
    isAvailable: true,
  },
  {
    id: 2,
    title: "Spacious Family House",
    type: "House",
    address: "5 Lesi Ukrainky Ave, Uzhhorod",
    price: 700,
    rooms: 4,
    description: "Large house with a private garden, garage, and modern kitchen. Perfect for families.",
    isAvailable: true,
  },
  {
    id: 3,
    title: "Modern Apartment",
    type: "Apartment",
    address: "88 Nezalezhnosti Blvd, Uzhhorod",
    price: 480,
    rooms: 2,
    description: "Renovated apartment on the 5th floor with a great city view and new appliances.",
    isAvailable: false,
  },
];

export default function Home() {
  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-emerald-600 to-emerald-800 text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl font-bold mb-4">🏠 RentHome</h1>
          <p className="text-xl mb-8 opacity-90">
            Find your perfect home to rent. Browse available houses by location, price, and size.
          </p>
          <a href="/listings" className="bg-white text-emerald-700 px-8 py-3 rounded-lg font-semibold hover:bg-emerald-100 transition inline-block">
            Browse Listings
          </a>
        </div>
      </section>

      {/* Featured Listings */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12 text-gray-900">
            Featured Listings
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {featuredListings.map(listing => (
              <HouseCard key={listing.id} {...listing} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}