import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { redirect } from 'next/navigation'
import dbConnect from '@/lib/db'
import User from '@/lib/models/User'
import RoleToggle from '@/components/RoleToggle'

export const metadata = {
    title: 'Users | Dashboard',
}

export default async function UsersPage() {
    const session = await getServerSession(authOptions)

    // Not logged in → login page
    if (!session) redirect('/auth/login')

    // Not admin → back to dashboard overview
    if (session.user.role !== 'admin') redirect('/dashboard')

    await dbConnect()
    const users = await User.find()
        .select('-password')
        .sort({ createdAt: -1 })
        .lean()

    return (
        <div>
            <h1 className="text-3xl font-bold mb-6 text-gray-900">
                User Management
            </h1>

            <div className="bg-white rounded-lg shadow overflow-hidden">
                <table className="w-full">
                    <thead className="bg-gray-50">
                        <tr>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Name</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Email</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Role</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Registered</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200">
                        {users.map((user) => (
                            <tr key={user._id.toString()} className="hover:bg-gray-50">
                                <td className="px-6 py-4 text-sm font-medium text-gray-900">
                                    {user.name}
                                </td>
                                <td className="px-6 py-4 text-sm text-gray-500">
                                    {user.email}
                                </td>
                                <td className="px-6 py-4">
                                    <span className={`px-2 py-1 text-xs rounded-full font-medium ${user.role === 'admin'
                                        ? 'bg-red-100 text-red-800'
                                        : 'bg-emerald-100 text-emerald-800'
                                        }`}>
                                        {user.role}
                                    </span>
                                </td>
                                <td className="px-6 py-4 text-sm text-gray-500">
                                    {new Date(user.createdAt).toLocaleDateString('en-GB')}
                                </td>
                                <td className="px-6 py-4">
                                    <RoleToggle
                                        userId={user._id.toString()}
                                        currentRole={user.role}
                                        currentUserId={session.user.id}
                                    />
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            <p className="mt-4 text-sm text-gray-500">
                Total users: {users.length}
            </p>
        </div>
    )
}