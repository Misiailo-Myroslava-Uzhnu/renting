'use client'
import { useFavorites } from '@/contexts/FavoritesContext'

export default function FavoriteButton({ houseId }) {
    const { toggleFavorite, isFavorite } = useFavorites()
    const liked = isFavorite(houseId)

    return (
        <button
            onClick={() => toggleFavorite(houseId)}
            className="text-xl transition hover:scale-110 cursor-pointer"
            title={liked ? 'Remove from favourites' : 'Add to favourites'}
        >
            {liked ? '❤️' : '🤍'}
        </button>
    )
}