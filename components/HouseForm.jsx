'use client'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { useRouter } from 'next/navigation'
import { toast } from 'sonner'
import Link from 'next/link'

import { createHouseSchema } from '@/lib/validations/house'
import FormField from '@/components/forms/FormField'

const TYPES = ['Apartment', 'House', 'Studio', 'Villa']

export default function HouseForm({ mode = 'create', initialData, houseId }) {
    const router = useRouter()
    const isEdit = mode === 'edit'

    const {
        register,
        handleSubmit,
        formState: { errors, isSubmitting },
    } = useForm({
        resolver: zodResolver(createHouseSchema),
        defaultValues: {
            title: initialData?.title ?? '',
            type: initialData?.type ?? '',
            address: initialData?.address ?? '',
            price: initialData?.price ?? 0,
            rooms: initialData?.rooms ?? 1,
            description: initialData?.description ?? '',
            isAvailable: initialData?.isAvailable ?? true,
        },
    })

    const onSubmit = async (data) => {
        const url = isEdit ? `/api/houses/${houseId}` : '/api/houses'
        const method = isEdit ? 'PUT' : 'POST'

        try {
            const res = await fetch(url, {
                method,
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(data),
            })
            if (!res.ok) {
                const body = await res.json().catch(() => ({}))
                throw new Error(
                    body.error || body.errors?.join(', ') || 'Failed to save'
                )
            }
            toast.success(isEdit ? 'Changes saved' : 'House listing created')
            router.push(
                isEdit ? `/dashboard/houses/${houseId}` : '/dashboard/houses'
            )
            router.refresh()
        } catch (e) {
            toast.error(e.message)
        }
    }

    return (
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                <FormField label="Title" required error={errors.title?.message}>
                    <input
                        type="text"
                        {...register('title')}
                        className={`w-full px-4 py-2 border rounded focus:outline-none focus:border-emerald-500 ${errors.title ? 'border-red-500' : 'border-gray-300'
                            }`}
                    />
                </FormField>

                <FormField label="Type" required error={errors.type?.message}>
                    <select
                        {...register('type')}
                        className={`w-full px-4 py-2 border rounded focus:outline-none focus:border-emerald-500 ${errors.type ? 'border-red-500' : 'border-gray-300'
                            }`}
                    >
                        <option value="">Select type...</option>
                        {TYPES.map((t) => (
                            <option key={t} value={t}>{t}</option>
                        ))}
                    </select>
                </FormField>

                <div className="md:col-span-2">
                    <FormField label="Address" required error={errors.address?.message}>
                        <input
                            type="text"
                            {...register('address')}
                            className={`w-full px-4 py-2 border rounded focus:outline-none focus:border-emerald-500 ${errors.address ? 'border-red-500' : 'border-gray-300'
                                }`}
                        />
                    </FormField>
                </div>

                <FormField label="Price ($/month)" required error={errors.price?.message}>
                    <input
                        type="number"
                        min="1"
                        step="1"
                        {...register('price', { valueAsNumber: true })}
                        className={`w-full px-4 py-2 border rounded focus:outline-none focus:border-emerald-500 ${errors.price ? 'border-red-500' : 'border-gray-300'
                            }`}
                    />
                </FormField>

                <FormField label="Number of Rooms" required error={errors.rooms?.message}>
                    <input
                        type="number"
                        min="1"
                        step="1"
                        {...register('rooms', { valueAsNumber: true })}
                        className={`w-full px-4 py-2 border rounded focus:outline-none focus:border-emerald-500 ${errors.rooms ? 'border-red-500' : 'border-gray-300'
                            }`}
                    />
                </FormField>

            </div>

            <FormField label="Description" error={errors.description?.message}>
                <textarea
                    rows="4"
                    {...register('description')}
                    className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:border-emerald-500"
                />
            </FormField>

            <FormField>
                <label className="inline-flex items-center gap-2 cursor-pointer">
                    <input
                        type="checkbox"
                        {...register('isAvailable')}
                        className="w-4 h-4 accent-emerald-600"
                    />
                    <span className="text-gray-700 font-semibold">Available for rent</span>
                </label>
            </FormField>

            <div className="flex gap-4">
                <button
                    type="submit"
                    disabled={isSubmitting}
                    className="bg-emerald-700 text-white px-6 py-3 rounded hover:bg-emerald-800 font-semibold disabled:opacity-50"
                >
                    {isSubmitting
                        ? 'Saving...'
                        : isEdit ? 'Save Changes' : 'Create Listing'}
                </button>
                <Link
                    href={isEdit ? `/dashboard/houses/${houseId}` : '/dashboard/houses'}
                    className="bg-gray-200 text-gray-700 px-6 py-3 rounded hover:bg-gray-300 font-semibold inline-block"
                >
                    Cancel
                </Link>
            </div>
        </form>
    )
}