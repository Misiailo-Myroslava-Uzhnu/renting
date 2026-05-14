'use client'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { signIn } from 'next-auth/react'
import { useRouter } from 'next/navigation'
import { toast } from 'sonner'
import Link from 'next/link'

import { registerFormSchema } from '@/lib/validations/auth'
import FormField from '@/components/forms/FormField'

export default function RegisterForm() {
    const router = useRouter()
    const {
        register,
        handleSubmit,
        setError,
        formState: { errors, isSubmitting },
    } = useForm({
        resolver: zodResolver(registerFormSchema),
        defaultValues: {
            name: '',
            email: '',
            password: '',
            confirmPassword: '',
        },
    })

    const onSubmit = async (data) => {
        try {
            // Step 1: Register (don't send confirmPassword to server)
            const res = await fetch('/api/auth/register', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    name: data.name,
                    email: data.email,
                    password: data.password,
                }),
            })
            const body = await res.json().catch(() => ({}))

            if (res.status === 409) {
                // Duplicate email → map error to the email field
                setError('email', {
                    type: 'server',
                    message: body.error || 'Email already in use',
                })
                toast.error('Email already taken')
                return
            }
            if (!res.ok) {
                toast.error(body.error || 'Registration failed')
                return
            }

            // Step 2: Auto sign-in after successful registration
            const signInResult = await signIn('credentials', {
                email: data.email,
                password: data.password,
                redirect: false,
            })
            if (signInResult?.error) {
                toast.warning('Registered, but auto sign-in failed. Please log in.')
                router.push('/auth/login')
                return
            }

            toast.success('Account created! Welcome to RentHome.')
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
                    Create Account
                </h1>

                <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                    <FormField label="Full Name" error={errors.name?.message}>
                        <input
                            type="text"
                            {...register('name')}
                            className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:border-emerald-500"
                        />
                    </FormField>

                    <FormField label="Email" error={errors.email?.message}>
                        <input
                            type="email"
                            {...register('email')}
                            className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:border-emerald-500"
                        />
                    </FormField>

                    <FormField label="Password" error={errors.password?.message}>
                        <input
                            type="password"
                            autoComplete="new-password"
                            {...register('password')}
                            className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:border-emerald-500"
                        />
                    </FormField>

                    <FormField
                        label="Confirm Password"
                        error={errors.confirmPassword?.message}
                    >
                        <input
                            type="password"
                            autoComplete="new-password"
                            {...register('confirmPassword')}
                            className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:border-emerald-500"
                        />
                    </FormField>

                    <button
                        type="submit"
                        disabled={isSubmitting}
                        className="w-full bg-emerald-700 text-white py-2 rounded hover:bg-emerald-800 font-semibold disabled:opacity-50 transition"
                    >
                        {isSubmitting ? 'Creating account...' : 'Create Account'}
                    </button>
                </form>

                <p className="text-center mt-4 text-gray-600 text-sm">
                    Already have an account?{' '}
                    <Link
                        href="/auth/login"
                        className="text-emerald-700 hover:underline"
                    >
                        Sign In
                    </Link>
                </p>
            </div>
        </div>
    )
}