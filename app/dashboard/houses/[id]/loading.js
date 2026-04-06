export default function Loading() {
    return (
        <div>
            {/* Посилання "Назад" */}
            <div className="h-4 bg-gray-200 rounded w-32 mb-4 animate-pulse"></div>

            <div className="bg-white rounded-lg shadow p-8">
                {/* Заголовок + кнопки дій */}
                <div className="flex justify-between items-start mb-6">
                    <div className="flex items-center gap-4">
                        <div className="w-14 h-14 bg-gray-200 rounded animate-pulse"></div>
                        <div className="h-8 bg-gray-200 rounded w-64 animate-pulse"></div>
                    </div>
                    <div className="flex gap-2">
                        <div className="h-10 bg-gray-200 rounded w-20 animate-pulse"></div>
                        <div className="h-10 bg-gray-200 rounded w-24 animate-pulse"></div>
                    </div>
                </div>

                {/* Сітка характеристик */}
                <div className="grid grid-cols-2 gap-6 mb-6">
                    {[...Array(5)].map((_, i) => (
                        <div key={i}>
                            <div className="h-3 bg-gray-200 rounded w-20 mb-2 animate-pulse"></div>
                            <div className="h-5 bg-gray-200 rounded w-36 animate-pulse"></div>
                        </div>
                    ))}
                </div>

                {/* Опис */}
                <div>
                    <div className="h-3 bg-gray-200 rounded w-16 mb-2 animate-pulse"></div>
                    <div className="h-4 bg-gray-200 rounded w-full mb-1 animate-pulse"></div>
                    <div className="h-4 bg-gray-200 rounded w-5/6 animate-pulse"></div>
                </div>
            </div>
        </div>
    )
}