'use client'

import { useRouter } from 'next/navigation'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { zodResolver } from '@hookform/resolvers/zod'
import { useState } from 'react'

// Definisikan schema validasi dengan Zod
const schema = z.object({
  username: z.string().min(1, 'Please enter your username'),
  role: z.enum(['user', 'admin', 'moderator'], {
    errorMap: () => ({ message: 'Please select your role' }),
  }),
  password: z.string().min(1, 'Please enter your password'),
})

export default function RegisterBox() {
  const router = useRouter()
  const [showPassword, setShowPassword] = useState(false)

  // Setup React Hook Form dengan zodResolver
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(schema),
  })

  const onSubmit = (data) => {
    // data sudah valid di sini
    console.log(data)
    // misal redirect ke dashboard
    router.push('/dashboard')
  }

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100 px-4">
      <div className="max-w-sm w-full p-6 bg-white rounded-xl shadow">
        <img src="/logoipsum.svg" alt="Logo" className="mx-auto mb-5 w-32 h-[52px]" />
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          {/* USERNAME */}
          <div>
            <label htmlFor="username" className="block text-sm font-bold text-gray-700 mb-1">
              Username
            </label>
            <input
              id="username"
              {...register('username')}
              className={`w-full border px-2 py-2 rounded text-sm ${
                errors.username ? 'border-red-500' : 'border-gray-300'
              }`}
              placeholder="Input username"
            />
            {errors.username && (
              <p className="text-sm text-red-500 mt-1">{errors.username.message}</p>
            )}
          </div>

          {/* PASSWORD */}
          <div className="relative">
            <label htmlFor="password" className="block text-sm font-bold text-gray-700 mb-1">
              Password
            </label>
            <input
              id="password"
              type={showPassword ? 'text' : 'password'}
              {...register('password')}
              className={`w-full border px-2 py-2 rounded text-sm pr-10 ${
                errors.password ? 'border-red-500' : 'border-gray-300'
              }`}
              placeholder="Input password"
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-11 transform -translate-y-1/2 text-gray-500 hover:text-gray-700 focus:outline-none"
              aria-label={showPassword ? 'Hide password' : 'Show password'}
            >
              {showPassword ? (
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                </svg>
              ) : (
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.542-7a9.957 9.957 0 012.755-4.412m1.42-1.42A9.953 9.953 0 0112 5c4.477 0 8.268 2.943 9.542 7a10.1 10.1 0 01-1.33 2.36M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3l18 18" />
                </svg>
              )}
            </button>
            {errors.password && (
              <p className="text-sm text-red-500 mt-1">{errors.password.message}</p>
            )}
          </div>

          {/* ROLE */}
          <div>
            <label htmlFor="role" className="block text-sm font-bold text-gray-700 mb-1">
              Role
            </label>
            <select
              id="role"
              {...register('role')}
              className={`w-full border px-2 py-2 rounded text-sm bg-white ${
                errors.role ? 'border-red-500' : 'border-gray-300'
              }`}
            >
              <option value="">-- Select Role --</option>
              <option value="user">User</option>
              <option value="admin">Admin</option>
            </select>
            {errors.role && (
              <p className="text-sm text-red-500 mt-1">{errors.role.message}</p>
            )}
          </div>

          {/* TOMBOL REGISTER */}
          <button
            type="submit"
            className="w-full mt-2 bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 rounded-md text-sm"
          >
            Register
          </button>

          <p className="text-sm text-center text-gray-600 mt-3 mb-3">
            Already have an account?{' '}
            <a href="/login" className="text-blue-600 underline">
              Login
            </a>
          </p>
        </form>
      </div>
    </div>
  )
}
