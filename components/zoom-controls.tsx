"use client"

import { Plus, Minus } from "lucide-react"
import { Button } from "@/components/ui/button"

interface ZoomControlsProps {
  onZoomIn: () => void
  onZoomOut: () => void
  zoom: number
}

export function ZoomControls({ onZoomIn, onZoomOut, zoom }: ZoomControlsProps) {
  return (
    <div className="absolute bottom-4 right-4 flex flex-col gap-2 z-20">
      <Button
        size="icon"
        className="w-10 h-10 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-white"
        onClick={onZoomIn}
        disabled={zoom >= 3}
      >
        <Plus className="w-5 h-5" />
      </Button>
      <Button
        size="icon"
        className="w-10 h-10 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-white"
        onClick={onZoomOut}
        disabled={zoom <= 1}
      >
        <Minus className="w-5 h-5" />
      </Button>
    </div>
  )
}
