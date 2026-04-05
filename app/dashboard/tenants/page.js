export const metadata = { title: "Tenants" };

const tenants = [
    { id: 1, name: "Ivan Petrenko", phone: "+380 99 111-22-33", house: "Cozy Studio in City Center", since: "2024-03-01" },
    { id: 2, name: "Maria Koval", phone: "+380 67 444-55-66", house: "Spacious Family House", since: "2023-11-15" },
    { id: 3, name: "Oleh Sydorenko", phone: "+380 50 777-88-99", house: "Central 3-Room Apartment", since: "2024-01-20" },
    { id: 4, name: "Natalia Bondar", phone: "+380 93 222-33-44", house: "Countryside Villa", since: "2024-02-10" },
];

export default function TenantsPage() {
    return (
        <div>
            <h1 className="text-3xl font-bold mb-6 text-gray-900">Tenants</h1>

            <div className="bg-white rounded-lg shadow overflow-hidden">
                <table className="w-full">
                    <thead className="bg-gray-50">
                        <tr>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Name</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Phone</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Renting</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Tenant Since</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200">
                        {tenants.map((tenant) => (
                            <tr key={tenant.id} className="hover:bg-gray-50">
                                <td className="px-6 py-4 font-medium text-gray-900">👤 {tenant.name}</td>
                                <td className="px-6 py-4 text-gray-700">{tenant.phone}</td>
                                <td className="px-6 py-4 text-gray-700">{tenant.house}</td>
                                <td className="px-6 py-4 text-gray-700">{tenant.since}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}