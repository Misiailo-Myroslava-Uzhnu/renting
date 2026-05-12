const STATUS_CONFIG = {
    pending: { label: 'Pending', classes: 'bg-yellow-100 text-yellow-800' },
    confirmed: { label: 'Confirmed', classes: 'bg-blue-100 text-blue-800' },
    in_progress: { label: 'In Progress', classes: 'bg-purple-100 text-purple-800' },
    completed: { label: 'Completed', classes: 'bg-gray-200 text-gray-700' },
    cancelled: { label: 'Cancelled', classes: 'bg-red-100 text-red-700' },
}

export default function BookingStatusBadge({ status }) {
    const cfg = STATUS_CONFIG[status] || {
        label: status,
        classes: 'bg-gray-100 text-gray-700',
    }
    return (
        <span className={`inline-block text-xs font-semibold px-2 py-1 rounded ${cfg.classes}`}>
            {cfg.label}
        </span>
    )
}