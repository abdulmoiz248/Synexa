'use client'

import { useState } from 'react'
import { createClient } from '@/lib/supabase/client'
import { useRouter } from 'next/navigation'
import type { User } from '@supabase/supabase-js'

interface DashboardClientProps {
  user: User
}

export default function DashboardClient({ user }: DashboardClientProps) {
  const [loading, setLoading] = useState(false)
  const router = useRouter()
  const supabase = createClient()

  const handleSignOut = async () => {
    setLoading(true)
    await supabase.auth.signOut()
    router.push('/login')
    router.refresh()
  }

  const getProviderIcon = (provider: string) => {
    switch (provider) {
      case 'google':
        return (
          <svg className="h-5 w-5" viewBox="0 0 24 24">
            <path
              d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
              fill="#4285F4"
            />
            <path
              d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
              fill="#34A853"
            />
            <path
              d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
              fill="#FBBC05"
            />
            <path
              d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
              fill="#EA4335"
            />
          </svg>
        )
      case 'github':
        return (
          <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
            <path
              fillRule="evenodd"
              d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
              clipRule="evenodd"
            />
          </svg>
        )
      default:
        return null
    }
  }

  const authProvider = user.app_metadata?.provider || 'email'

  return (
    <div className="min-h-screen bg-gradient-to-br from-zinc-50 to-zinc-100 dark:from-zinc-900 dark:to-black">
      {/* Header */}
      <header className="bg-white dark:bg-zinc-950 border-b border-zinc-200 dark:border-zinc-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-full bg-gradient-to-br from-zinc-900 to-zinc-700 dark:from-zinc-100 dark:to-zinc-300 flex items-center justify-center text-white dark:text-zinc-900 font-bold text-lg">
                {user.user_metadata?.full_name?.[0]?.toUpperCase() || user.email?.[0]?.toUpperCase()}
              </div>
              <div>
                <h1 className="text-xl font-bold text-zinc-900 dark:text-zinc-50">Synexa Dashboard</h1>
                <p className="text-sm text-zinc-600 dark:text-zinc-400">Welcome back!</p>
              </div>
            </div>
            <button
              onClick={handleSignOut}
              disabled={loading}
              className="rounded-lg bg-zinc-900 dark:bg-zinc-50 px-4 py-2 text-sm font-semibold text-white dark:text-zinc-900 hover:bg-zinc-800 dark:hover:bg-zinc-200 focus:outline-none focus:ring-2 focus:ring-zinc-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              {loading ? 'Signing out...' : 'Sign Out'}
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {/* User Info Card */}
          <div className="bg-white dark:bg-zinc-950 rounded-xl shadow-lg p-6 border border-zinc-200 dark:border-zinc-800">
            <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-50 mb-4">
              Profile Information
            </h2>
            <div className="space-y-3">
              <div>
                <p className="text-sm text-zinc-600 dark:text-zinc-400">Full Name</p>
                <p className="text-base font-medium text-zinc-900 dark:text-zinc-50">
                  {user.user_metadata?.full_name || 'Not provided'}
                </p>
              </div>
              <div>
                <p className="text-sm text-zinc-600 dark:text-zinc-400">Email</p>
                <p className="text-base font-medium text-zinc-900 dark:text-zinc-50">{user.email}</p>
              </div>
              <div>
                <p className="text-sm text-zinc-600 dark:text-zinc-400">User ID</p>
                <p className="text-base font-mono text-xs text-zinc-900 dark:text-zinc-50 break-all">
                  {user.id}
                </p>
              </div>
            </div>
          </div>

          {/* Authentication Method Card */}
          <div className="bg-white dark:bg-zinc-950 rounded-xl shadow-lg p-6 border border-zinc-200 dark:border-zinc-800">
            <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-50 mb-4">
              Authentication
            </h2>
            <div className="space-y-3">
              <div>
                <p className="text-sm text-zinc-600 dark:text-zinc-400">Sign-in Method</p>
                <div className="flex items-center gap-2 mt-1">
                  {getProviderIcon(authProvider)}
                  <p className="text-base font-medium text-zinc-900 dark:text-zinc-50 capitalize">
                    {authProvider}
                  </p>
                </div>
              </div>
              <div>
                <p className="text-sm text-zinc-600 dark:text-zinc-400">Account Created</p>
                <p className="text-base font-medium text-zinc-900 dark:text-zinc-50">
                  {new Date(user.created_at).toLocaleDateString('en-US', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric',
                  })}
                </p>
              </div>
              <div>
                <p className="text-sm text-zinc-600 dark:text-zinc-400">Last Sign In</p>
                <p className="text-base font-medium text-zinc-900 dark:text-zinc-50">
                  {user.last_sign_in_at
                    ? new Date(user.last_sign_in_at).toLocaleDateString('en-US', {
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric',
                      })
                    : 'N/A'}
                </p>
              </div>
            </div>
          </div>

          {/* Account Status Card */}
          <div className="bg-white dark:bg-zinc-950 rounded-xl shadow-lg p-6 border border-zinc-200 dark:border-zinc-800">
            <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-50 mb-4">
              Account Status
            </h2>
            <div className="space-y-3">
              <div>
                <p className="text-sm text-zinc-600 dark:text-zinc-400">Email Verification</p>
                <div className="flex items-center gap-2 mt-1">
                  {user.email_confirmed_at ? (
                    <>
                      <svg
                        className="h-5 w-5 text-green-600 dark:text-green-400"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                        />
                      </svg>
                      <p className="text-base font-medium text-green-600 dark:text-green-400">
                        Verified
                      </p>
                    </>
                  ) : (
                    <>
                      <svg
                        className="h-5 w-5 text-yellow-600 dark:text-yellow-400"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
                        />
                      </svg>
                      <p className="text-base font-medium text-yellow-600 dark:text-yellow-400">
                        Pending
                      </p>
                    </>
                  )}
                </div>
              </div>
              <div>
                <p className="text-sm text-zinc-600 dark:text-zinc-400">Account Type</p>
                <p className="text-base font-medium text-zinc-900 dark:text-zinc-50">Standard</p>
              </div>
              <div>
                <p className="text-sm text-zinc-600 dark:text-zinc-400">Role</p>
                <p className="text-base font-medium text-zinc-900 dark:text-zinc-50">
                  {user.role || 'User'}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Welcome Message */}
        <div className="mt-8 bg-white dark:bg-zinc-950 rounded-xl shadow-lg p-8 border border-zinc-200 dark:border-zinc-800">
          <h2 className="text-2xl font-bold text-zinc-900 dark:text-zinc-50 mb-4">
            Welcome to Synexa! 🎉
          </h2>
          <p className="text-zinc-600 dark:text-zinc-400 mb-4">
            Your account has been successfully created and you&apos;re now logged in. This is your
            personal dashboard where you can manage your account and access all Synexa features.
          </p>
          <div className="grid gap-4 md:grid-cols-3 mt-6">
            <div className="p-4 bg-zinc-50 dark:bg-zinc-900 rounded-lg">
              <h3 className="font-semibold text-zinc-900 dark:text-zinc-50 mb-2">
                🔒 Secure Authentication
              </h3>
              <p className="text-sm text-zinc-600 dark:text-zinc-400">
                Your data is protected with industry-standard security measures.
              </p>
            </div>
            <div className="p-4 bg-zinc-50 dark:bg-zinc-900 rounded-lg">
              <h3 className="font-semibold text-zinc-900 dark:text-zinc-50 mb-2">
                ⚡ Fast & Reliable
              </h3>
              <p className="text-sm text-zinc-600 dark:text-zinc-400">
                Built with Next.js and Supabase for optimal performance.
              </p>
            </div>
            <div className="p-4 bg-zinc-50 dark:bg-zinc-900 rounded-lg">
              <h3 className="font-semibold text-zinc-900 dark:text-zinc-50 mb-2">
                🚀 Ready to Scale
              </h3>
              <p className="text-sm text-zinc-600 dark:text-zinc-400">
                Your application is ready to grow with your needs.
              </p>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
