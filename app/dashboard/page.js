export const metadata = { title: "Dashboard" };

export default function DashboardPage() {
    return (
        <div>
            <h1 className="text-3xl font-bold mb-6 text-gray-900">Overview</h1>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-white p-6 rounded-lg shadow">
                    <h3 className="text-gray-500 text-sm font-bold uppercase">Total Listings</h3>
                    <p className="text-4xl font-bold text-emerald-700 mt-2">8</p>
                </div>
                <div className="bg-white p-6 rounded-lg shadow">
                    <h3 className="text-gray-500 text-sm font-bold uppercase">Available Now</h3>
                    <p className="text-4xl font-bold text-green-600 mt-2">6</p>
                </div>
                <div className="bg-white p-6 rounded-lg shadow">
                    <h3 className="text-gray-500 text-sm font-bold uppercase">Avg. Price / Month</h3>
                    <p className="text-4xl font-bold text-blue-600 mt-2">$685</p>
                </div>
            </div>
        </div>
    );
}