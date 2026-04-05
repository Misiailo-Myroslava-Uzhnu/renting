import { houses } from './houses'

export function getHouseStats() {
    const total = houses.length
    const available = houses.filter(h => h.isAvailable).length
    const unavailable = total - available
    const types = [...new Set(houses.map(h => h.type))]
    const avgPrice = Math.round(houses.reduce((sum, h) => sum + h.price, 0) / total)

    return { total, available, unavailable, typesCount: types.length, avgPrice }
}