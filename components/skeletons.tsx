import { Skeleton } from "@/components/ui/skeleton"

export function WorldMapSkeleton() {
  return (
    <div className="relative w-full h-full bg-zinc-900/50 rounded-xl overflow-hidden">
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="text-center space-y-4">
          <div className="w-8 h-8 mx-auto">
            <Skeleton className="w-full h-full rounded-full bg-zinc-800" />
          </div>
          <Skeleton className="h-4 w-32 mx-auto bg-zinc-800" />
        </div>
      </div>
      
      <div className="absolute inset-0 opacity-10">
        <div className="grid grid-cols-8 grid-rows-6 h-full w-full">
          {Array.from({ length: 48 }).map((_, i) => (
            <div key={i} className="border border-zinc-800/30" />
          ))}
        </div>
      </div>
    </div>
  )
}

export function DataCenterCardSkeleton() {
  return (
    <div className="bg-zinc-900/90 backdrop-blur-sm rounded-2xl p-6 w-full lg:w-[320px]">
      <div className="flex items-center justify-between mb-6">
        <Skeleton className="h-6 w-32 bg-zinc-800" />
        <div className="flex items-center gap-2">
          <div className="flex">
            <Skeleton className="w-3 h-3 rounded-full bg-zinc-800" />
            <Skeleton className="w-3 h-3 rounded-full bg-zinc-800 -ml-1" />
            <Skeleton className="w-3 h-3 rounded-full bg-zinc-800 -ml-1" />
          </div>
          <Skeleton className="h-8 w-8 bg-zinc-800" />
        </div>
      </div>

      <div className="flex items-center gap-6 mb-6">
        <div className="w-32 h-32">
          <Skeleton className="w-full h-full rounded-full bg-zinc-800" />
        </div>

        <div className="flex-1 space-y-2">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="flex items-center gap-2">
              <Skeleton className="w-2 h-2 rounded-full bg-zinc-800" />
              <Skeleton className="h-4 w-24 bg-zinc-800" />
            </div>
          ))}
        </div>
      </div>

      <Skeleton className="w-full h-10 rounded-full bg-zinc-800" />
    </div>
  )
}

export function DataCenterModalSkeleton() {
  return (
    <div className="bg-zinc-950 border border-zinc-800 rounded-lg max-w-3xl lg:max-w-4xl p-0">
      <div className="p-6 lg:p-8">
        <div className="mb-8">
          <Skeleton className="h-8 w-48 bg-zinc-800" />
        </div>

        <div className="hidden lg:grid lg:grid-cols-3 gap-6 mb-8">
          {Array.from({ length: 5 }).map((_, i) => (
            <div key={i} className="flex items-center gap-4 p-4 rounded-xl bg-zinc-900/50">
              <Skeleton className="w-8 h-8 bg-zinc-800" />
              <Skeleton className="w-6 h-6 rounded-full bg-zinc-800" />
              <Skeleton className="flex-1 h-4 bg-zinc-800" />
              <Skeleton className="w-12 h-6 rounded-full bg-zinc-800" />
            </div>
          ))}
        </div>

        <div className="lg:hidden space-y-3 mb-8">
          {Array.from({ length: 5 }).map((_, i) => (
            <div key={i} className="flex items-center gap-3 p-3 rounded-xl bg-zinc-900/50">
              <Skeleton className="w-6 h-6 bg-zinc-800" />
              <Skeleton className="w-5 h-5 rounded-full bg-zinc-800" />
              <Skeleton className="flex-1 h-4 bg-zinc-800" />
              <Skeleton className="w-10 h-5 rounded-full bg-zinc-800" />
            </div>
          ))}
        </div>

        <div className="flex items-center justify-center gap-2">
          {Array.from({ length: 5 }).map((_, i) => (
            <Skeleton key={i} className="w-8 h-8 rounded bg-zinc-800" />
          ))}
        </div>
      </div>
    </div>
  )
}

export function LocationsTableSkeleton() {
  return (
    <div className="hidden lg:block border border-zinc-800 rounded-xl overflow-hidden">
      <div className="bg-zinc-900/50">
        <div className="grid grid-cols-6 gap-4 p-4 border-b border-zinc-800">
          <Skeleton className="h-4 w-24 bg-zinc-800" />
          <Skeleton className="h-4 w-16 bg-zinc-800" />
          <Skeleton className="h-4 w-20 bg-zinc-800" />
          <Skeleton className="h-4 w-16 bg-zinc-800" />
          <Skeleton className="h-4 w-20 bg-zinc-800" />
          <Skeleton className="h-4 w-16 bg-zinc-800" />
        </div>

        {Array.from({ length: 8 }).map((_, i) => (
          <div key={i} className="grid grid-cols-6 gap-4 p-4 border-b border-zinc-800/50 last:border-b-0">
            <div className="space-y-2">
              <Skeleton className="h-3 w-16 bg-zinc-800" />
              <Skeleton className="h-3 w-20 bg-zinc-800" />
            </div>
            <div className="space-y-2">
              <Skeleton className="h-4 w-32 bg-zinc-800" />
              <Skeleton className="h-3 w-24 bg-zinc-800" />
            </div>
            <div className="space-y-1">
              {Array.from({ length: 2 }).map((_, j) => (
                <Skeleton key={j} className="h-3 w-20 bg-zinc-800" />
              ))}
            </div>
            <Skeleton className="h-4 w-16 bg-zinc-800" />
            <Skeleton className="h-4 w-12 bg-zinc-800" />
            <Skeleton className="h-8 w-8 rounded bg-zinc-800" />
          </div>
        ))}
      </div>
    </div>
  )
}

export function MobileCardsSkeleton() {
  return (
    <div className="lg:hidden space-y-4">
      {Array.from({ length: 6 }).map((_, i) => (
        <div key={i} className="bg-zinc-900/50 border border-zinc-800 rounded-xl p-4">
          <div className="flex items-start justify-between mb-3">
            <div className="space-y-2">
              <Skeleton className="h-5 w-32 bg-zinc-800" />
              <Skeleton className="h-3 w-24 bg-zinc-800" />
            </div>
            <Skeleton className="h-8 w-8 rounded bg-zinc-800" />
          </div>

          <div className="flex flex-wrap gap-2 mb-3">
            {Array.from({ length: 2 }).map((_, j) => (
              <Skeleton key={j} className="h-6 w-16 rounded-full bg-zinc-800" />
            ))}
          </div>

          <div className="space-y-2">
            <div className="flex justify-between">
              <Skeleton className="h-3 w-12 bg-zinc-800" />
              <Skeleton className="h-3 w-16 bg-zinc-800" />
            </div>
            <div className="flex justify-between">
              <Skeleton className="h-3 w-16 bg-zinc-800" />
              <Skeleton className="h-3 w-20 bg-zinc-800" />
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}

export function LocationsSectionSkeleton() {
  return (
    <div className="mt-8 space-y-6">
      <div className="flex items-center gap-4">
        <Skeleton className="h-10 flex-1 bg-zinc-800" />
      </div>

      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="flex gap-2">
            <Skeleton className="h-8 w-16 bg-zinc-800" />
            <Skeleton className="h-8 w-16 bg-zinc-800" />
          </div>
          <div className="flex gap-2">
            <Skeleton className="h-8 w-20 bg-zinc-800" />
            <Skeleton className="h-8 w-20 bg-zinc-800" />
          </div>
        </div>
        <Skeleton className="h-8 w-24 bg-zinc-800" />
      </div>

      <LocationsTableSkeleton />
      
      <MobileCardsSkeleton />
    </div>
  )
}
