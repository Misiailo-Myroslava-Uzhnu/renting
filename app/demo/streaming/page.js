import { Suspense } from 'react'
import { PostSkeleton, StatSkeleton } from '@/components/skeletons/PostSkeleton'

async function FastStats() {
    await new Promise(resolve => setTimeout(resolve, 500))
    return (
        <div className="grid grid-cols-3 gap-4 mb-8">
            <div className="bg-white rounded-lg shadow p-6">
                <h3 className="text-gray-500 text-sm">Всього будинків</h3>
                <p className="text-3xl font-bold text-emerald-700">8</p>
            </div>
            <div className="bg-white rounded-lg shadow p-6">
                <h3 className="text-gray-500 text-sm">Доступних</h3>
                <p className="text-3xl font-bold text-green-600">5</p>
            </div>
            <div className="bg-white rounded-lg shadow p-6">
                <h3 className="text-gray-500 text-sm">Орендовано</h3>
                <p className="text-3xl font-bold text-red-600">3</p>
            </div>
        </div>
    )
}

async function SlowPosts() {
    await new Promise(resolve => setTimeout(resolve, 3000))
    const response = await fetch('https://jsonplaceholder.typicode.com/posts?_limit=3')
    const posts = await response.json()
    return (
        <div className="space-y-4">
            <h2 className="text-2xl font-bold">Повільні пости (3 сек)</h2>
            {posts.map(post => (
                <article key={post.id} className="bg-white rounded-lg shadow p-6">
                    <h3 className="text-xl font-bold mb-2">{post.title}</h3>
                    <p className="text-gray-600">{post.body}</p>
                </article>
            ))}
        </div>
    )
}

export default function StreamingPage() {
    return (
        <div className="container mx-auto px-4 py-8">
            <h1 className="text-4xl font-bold mb-8">Streaming Demo</h1>
            <div className="bg-blue-50 p-4 rounded mb-8">
                <p className="text-blue-800">
                    Статистика з'явиться через 0.5 сек, пости через 3 сек.
                    Дивіться як контент стрімиться поступово!
                </p>
            </div>

            {/* Швидкий контент */}
            <Suspense fallback={
                <div className="grid grid-cols-3 gap-4 mb-8">
                    <StatSkeleton />
                    <StatSkeleton />
                    <StatSkeleton />
                </div>
            }>
                <FastStats />
            </Suspense>

            {/* Повільний контент */}
            <Suspense fallback={
                <div className="space-y-4">
                    <div className="h-8 bg-gray-200 rounded w-48 animate-pulse mb-4"></div>
                    <PostSkeleton />
                    <PostSkeleton />
                    <PostSkeleton />
                </div>
            }>
                <SlowPosts />
            </Suspense>
        </div>
    )
}