"use client"

import { DataCenterCard } from "@/components/data-center-card"
import { LocationsSection } from "@/components/locations-section"
import { ZoomControls } from "@/components/zoom-controls"
import { WorldMap } from "@/components/world-map-wrapper"
import type { LayoutProps } from "./types"

export function DesktopLayout(props: LayoutProps) {
  const { setIsModalOpen, zoom, onZoomChange, onZoomIn, onZoomOut } = props

  return (
    <div className="hidden lg:block">
      <div className="p-6">
        <h1 className="text-2xl font-normal mb-8">Node Data center</h1>

        <div className="relative">
          <div className="absolute left-6 top-6 z-10">
            <DataCenterCard onViewAll={() => setIsModalOpen(true)} />
          </div>

          <div className="relative h-[400px] overflow-hidden rounded-xl">
            <WorldMap zoom={zoom} onZoomChange={onZoomChange} />
          </div>

          <ZoomControls onZoomIn={onZoomIn} onZoomOut={onZoomOut} zoom={zoom} />
        </div>

        <LocationsSection />
      </div>
    </div>
  )
}