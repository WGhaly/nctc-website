"use client"

import { lazy, Suspense, useState } from "react"

const Spline = lazy(() => import("@splinetool/react-spline"))

interface SplineSceneProps {
  scene: string
  className?: string
}

export function SplineScene({ scene, className = "" }: SplineSceneProps) {
  const [isLoading, setIsLoading] = useState(true)

  return (
    <div className={`relative ${className}`}>
      {isLoading && (
        <div className="absolute inset-0 flex items-center justify-center bg-black/50">
          <div className="h-8 w-8 animate-spin rounded-full border-4 border-gray-300 border-t-white" />
        </div>
      )}
      <Suspense
        fallback={
          <div className="flex h-full w-full items-center justify-center">
            <div className="h-8 w-8 animate-spin rounded-full border-4 border-gray-300 border-t-white" />
          </div>
        }
      >
        <Spline
          scene={scene}
          onLoad={() => setIsLoading(false)}
          className={className}
        />
      </Suspense>
    </div>
  )
}
