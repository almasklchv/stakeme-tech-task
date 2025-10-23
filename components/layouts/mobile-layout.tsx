"use client"

import { DataCenterCard } from "@/components/data-center-card"
import { LocationsSection } from "@/components/locations-section"
import { ZoomControls } from "@/components/zoom-controls"
import { WorldMap } from "@/components/world-map-wrapper"
import type { LayoutProps } from "./types"

export function MobileLayout(props: LayoutProps) {
  const { setIsModalOpen, zoom, onZoomChange, onZoomIn, onZoomOut } = props

  return (
    <div className="md:hidden">
      <div className="p-4">
        <h1 className="text-xl font-normal mb-4">Node Data center</h1>

        <div className="relative h-[250px] overflow-hidden rounded-xl mb-4">
          <WorldMap zoom={zoom} onZoomChange={onZoomChange} />
          <ZoomControls onZoomIn={onZoomIn} onZoomOut={onZoomOut} zoom={zoom} />
        </div>

        <DataCenterCard onViewAll={() => setIsModalOpen(true)} />

        <LocationsSection />
      </div>
    </div>
  )
}