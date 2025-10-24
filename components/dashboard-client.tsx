"use client"

import { useState } from "react"
import { DataCenterModal } from "@/components/data-center-modal"
import { ResponsiveLayout } from "@/components/layouts/responsive-layout"
import { DataProvider } from "@/components/data-provider"

export function DashboardClient() {
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [zoom, setZoom] = useState(1)

  const handleZoomIn = () => {
    setZoom((prev) => Math.min(prev + 0.2, 3))
  }

  const handleZoomOut = () => {
    setZoom((prev) => Math.max(prev - 0.2, 1))
  }

  return (
    <DataProvider>
      <div className="min-h-screen bg-black text-white">
        <ResponsiveLayout
          isModalOpen={isModalOpen}
          setIsModalOpen={setIsModalOpen}
          zoom={zoom}
          onZoomChange={setZoom}
          onZoomIn={handleZoomIn}
          onZoomOut={handleZoomOut}
        />
        
        <DataCenterModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
      </div>
    </DataProvider>
  )
}
