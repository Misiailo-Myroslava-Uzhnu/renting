'use client'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { signIn } from 'next-auth/react'
import { useRouter } from 'next/navigation'
import { toast } from 'sonner'
import Link from 'next/link'

import { loginSchema } from '@/lib/validations/auth'
import FormField from '@/components/forms/FormField'

export default function LoginForm() {
    const router = useRouter()
    const {
        register,
        handleSubmit,
        setError,
        formState: { errors, isSubmitting },
    } = useForm({
        resolver: zodResolver(loginSchema),
        defaultValues: { email: '', password: '' },
    })

    const onSubmit = async (data) => {
        try {
            const result = await signIn('credentials', {
                ...data,
                redirect: false,
            })
            if (result?.error) {
                // Map server error to the password field
                setError('password', {
                    type: 'server',
                    message: 'Invalid email or password',
                })
                toast.error('Sign in failed')
                return
            }
            toast.success('Welcome to RentHome!')
            router.push('/dashboard')
            router.refresh()
        } catch {
            toast.error('Something went wrong. Please try again.')
        }
    }

    return (
        <div className="max-w-md mx-auto mt-10 px-4">
            <div className="bg-white rounded-lg shadow p-8">
                <h1 className="text-2xl font-bold text-center mb-6 text-gray-900">
                    Sign In
                </h1>

                <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                    <FormField label="Email" error={errors.email?.message}>
                        <input
                            type="email"
                            autoComplete="email"
                            {...register('email')}
                            className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:border-emerald-500"
                        />
                    </FormField>

                    <FormField label="Password" error={errors.password?.message}>
                        <input
                            type="password"
                            autoComplete="current-password"
                            {...register('password')}
                            className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:border-emerald-500"
                        />
                    </FormField>

                    <button
                        type="submit"
                        disabled={isSubmitting}
                        className="w-full bg-emerald-700 text-white py-2 rounded hover:bg-emerald-800 font-semibold disabled:opacity-50 transition"
                    >
                        {isSubmitting ? 'Signing in...' : 'Sign In'}
                    </button>
                </form>

                <p className="text-center mt-4 text-gray-600 text-sm">
                    Don&apos;t have an account?{' '}
                    <Link
                        href="/auth/register"
                        className="text-emerald-700 hover:underline"
                    >
                        Register
                    </Link>
                </p>
            </div>
        </div>
    )
}