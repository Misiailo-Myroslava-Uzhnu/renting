// No 'use client' — this is a Server Component!
const colorClasses = {
    emerald: 'text-emerald-700',
    green: 'text-green-600',
    blue: 'text-blue-600',
    red: 'text-red-600',
    amber: 'text-amber-600',
}

export default function StatsCard({ title, value, subtitle, color = 'emerald' }) {
    return (
        <div className="bg-white p-6 rounded-lg shadow-md border border-gray-200">
            <h3 className="text-gray-500 text-sm font-bold uppercase tracking-wide">{title}</h3>
            <p className={`text-4xl font-bold mt-2 ${colorClasses[color] ?? colorClasses.emerald}`}>
                {value}
            </p>
            {subtitle && <p className="text-gray-400 text-sm mt-1">{subtitle}</p>}
        </div>
    )
}