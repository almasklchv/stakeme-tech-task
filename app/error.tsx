"use client"

import { useEffect } from 'react'

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  useEffect(() => {
    console.error('Dashboard error:', error)
  }, [error])

  return (
    <div className="min-h-screen bg-black text-white flex items-center justify-center">
      <div className="text-center max-w-md mx-auto p-6">
        <h2 className="text-2xl font-semibold mb-4 text-red-400">Something went wrong!</h2>
        <p className="text-gray-400 mb-6">
          There was an error loading the Node Data Center dashboard. Please try again.
        </p>
        <button
          onClick={reset}
          className="bg-white text-black px-6 py-2 rounded-full hover:bg-gray-200 transition-colors"
        >
          Try again
        </button>
      </div>
    </div>
  )
}
