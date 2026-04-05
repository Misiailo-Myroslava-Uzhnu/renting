export default function Home() {
  return (
    <div className="min-h-screen">

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-emerald-600 to-emerald-800 text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl font-bold mb-4">
            🏠 RentHome
          </h1>
          <p className="text-xl mb-8 opacity-90">
            Find your perfect home to rent. Browse available houses by location, price, and size.
          </p>
          <button className="bg-white text-emerald-700 px-8 py-3 rounded-lg font-semibold hover:bg-emerald-100 transition">
            Browse Listings
          </button>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12 text-gray-900">
            Why Choose RentHome?
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

            {/* Card 1 */}
            <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition">
              <div className="text-4xl mb-4">🔍</div>
              <h3 className="text-xl font-semibold mb-2 text-gray-900">Smart Search</h3>
              <p className="text-gray-600">
                Filter houses by type, address, number of rooms, and price range to find exactly what you need.
              </p>
            </div>

            {/* Card 2 */}
            <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition">
              <div className="text-4xl mb-4">✅</div>
              <h3 className="text-xl font-semibold mb-2 text-gray-900">Live Availability</h3>
              <p className="text-gray-600">
                Each listing shows real-time availability status so you never waste time on taken properties.
              </p>
            </div>

            {/* Card 3 */}
            <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition">
              <div className="text-4xl mb-4">📋</div>
              <h3 className="text-xl font-semibold mb-2 text-gray-900">Full Details</h3>
              <p className="text-gray-600">
                Every listing includes title, type, address, price, number of rooms, and a full description.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* Sample Listing Preview */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12 text-gray-900">
            Sample Listing
          </h2>
          <div className="max-w-md mx-auto bg-gray-50 rounded-xl shadow-md p-6 border border-gray-200">
            <div className="flex justify-between items-start mb-2">
              <h3 className="text-xl font-bold text-gray-900">Cozy Studio Apartment</h3>
              <span className="bg-emerald-100 text-emerald-700 text-sm px-2 py-1 rounded-full font-medium">
                Available
              </span>
            </div>
            <p className="text-sm text-gray-500 mb-1">🏷️ Type: Apartment</p>
            <p className="text-sm text-gray-500 mb-1">📍 Address: 12 Shevchenka St, Uzhhorod</p>
            <p className="text-sm text-gray-500 mb-1">🛏️ Rooms: 1</p>
            <p className="text-sm text-gray-500 mb-3">💰 Price: $350 / month</p>
            <p className="text-gray-600 text-sm">
              A bright and fully furnished studio in the city center. Includes Wi-Fi, all utilities, and parking.
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-800 text-white py-8">
        <div className="container mx-auto px-4 text-center">
          <p className="text-gray-400">
            © 2025 Your Name | RentHome | Course "Fundamentals of Information Processing and Transmission"
          </p>
        </div>
      </footer>

    </div>
  )
}