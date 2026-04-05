'use client'

export default function SidebarToggle({ isOpen, onToggle }) {
    return (
        <button
            onClick={onToggle}
            className="w-full text-center text-gray-400 hover:text-white transition mb-4 cursor-pointer text-sm"
            title={isOpen ? 'Collapse menu' : 'Expand menu'}
        >
            {isOpen ? '◀ Collapse' : '▶'}
        </button>
    )
}