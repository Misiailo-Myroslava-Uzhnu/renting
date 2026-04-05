export default function AboutPage() {
    return (
        <div className="min-h-screen py-16">
            <div className="container mx-auto px-4 max-w-3xl">

                <h1 className="text-4xl font-bold mb-6 text-gray-900">
                    About RentHome
                </h1>

                <p className="text-lg text-gray-700 mb-4">
                    RentHome is a web application for browsing and managing house rental listings.
                    It is designed for both landlords who want to post properties and tenants
                    looking for their next home.
                </p>

                <p className="text-lg text-gray-700 mb-4">
                    Each property listing contains key information: a title, property type
                    (apartment, house, studio, etc.), full address, monthly rental price,
                    number of rooms, a detailed description, and real-time availability status.
                </p>

                <p className="text-lg text-gray-700">
                    Built with Next.js, Tailwind CSS, and modern web technologies as part of
                    the course "Fundamentals of Information Processing and Transmission".
                </p>

            </div>
        </div>
    )
}