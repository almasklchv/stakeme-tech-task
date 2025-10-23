"use client"

import dynamic from "next/dynamic"

const WorldMapComponent = dynamic(() => import("./world-map").then((mod) => ({ default: mod.WorldMap })), {
  ssr: false,
  loading: () => (
    <div className="w-full h-full bg-zinc-900 rounded-xl flex items-center justify-center">
      <div className="w-8 h-8 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
    </div>
  ),
})

interface WorldMapProps {
  zoom: number
  onZoomChange?: (zoom: number) => void
}

export function WorldMap({ zoom, onZoomChange }: WorldMapProps) {
  return <WorldMapComponent zoom={zoom} onZoomChange={onZoomChange} />
}
