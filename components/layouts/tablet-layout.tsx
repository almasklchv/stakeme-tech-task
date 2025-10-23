"use client"

import { DataCenterCard } from "@/components/data-center-card"
import { LocationsSection } from "@/components/locations-section"
import { ZoomControls } from "@/components/zoom-controls"
import { WorldMap } from "@/components/world-map-wrapper"
import type { LayoutProps } from "./types"

export function TabletLayout(props: LayoutProps) {
  const { setIsModalOpen, zoom, onZoomChange, onZoomIn, onZoomOut } = props

  return (
    <div className="hidden md:block lg:hidden">
      <div className="p-5">
        <h1 className="text-2xl font-normal mb-6">Node Data center</h1>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          <div className="relative h-[300px] overflow-hidden rounded-xl">
            <WorldMap zoom={zoom} onZoomChange={onZoomChange} />
            <ZoomControls onZoomIn={onZoomIn} onZoomOut={onZoomOut} zoom={zoom} />
          </div>

          <div className="flex items-start">
            <DataCenterCard onViewAll={() => setIsModalOpen(true)} />
          </div>
        </div>

        <LocationsSection />
      </div>
    </div>
  )
}