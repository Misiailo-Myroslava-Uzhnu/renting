'use client'
import { useState } from 'react'
import DashboardNav from './DashboardNav'
import SidebarToggle from './SidebarToggle'

export default function DashboardShell({ children }) {
    const [sidebarOpen, setSidebarOpen] = useState(true)

    return (
        <div className="flex min-h-[calc(100vh-130px)]">
            <aside className={`bg-gray-800 text-white transition-all duration-300 shrink-0 ${sidebarOpen ? 'w-64 p-6' : 'w-14 p-2'}`}>
                <SidebarToggle
                    isOpen={sidebarOpen}
                    onToggle={() => setSidebarOpen(!sidebarOpen)}
                />
                {sidebarOpen && (
                    <>
                        <h2 className="text-xl font-bold mb-6">⚙️ Dashboard</h2>
                        <DashboardNav />
                    </>
                )}
            </aside>
            <div className="flex-1 bg-gray-100 p-8">
                {children}
            </div>
        </div>
    )
}