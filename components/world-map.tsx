"use client"

import type React from "react"

import { useState, useRef, useEffect } from "react"
import { ComposableMap, Geographies, Geography, Marker, ZoomableGroup } from "react-simple-maps"
import { getNodeColors } from "@/lib/map-data"
import type { NodeData } from "@/lib/types"
import { WorldMapSkeleton } from "@/components/skeletons"
import { useData } from "@/components/data-provider"

interface WorldMapProps {
  zoom: number
  onZoomChange?: (zoom: number) => void
}

const geoUrl = "https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json"

export function WorldMap({ zoom, onZoomChange }: WorldMapProps) {
  const { nodesData, loading, error } = useData()
  const [selectedNode, setSelectedNode] = useState<NodeData | null>(null)
  const [tooltipPosition, setTooltipPosition] = useState<{ x: number; y: number } | null>(null)
  const containerRef = useRef<HTMLDivElement>(null)
  const lastTouchDistance = useRef<number | null>(null)

  const nodeColors = nodesData.length > 0 ? getNodeColors(nodesData) : {}

  useEffect(() => {
    const container = containerRef.current
    if (!container || !onZoomChange) return

    const handleWheel = (e: WheelEvent) => {
      e.preventDefault()
      const delta = e.deltaY > 0 ? -0.1 : 0.1
      const newZoom = Math.max(1, Math.min(3, zoom + delta))
      onZoomChange(newZoom)
    }

    const getTouchDistance = (touches: TouchList) => {
      const touch1 = touches[0]
      const touch2 = touches[1]
      const dx = touch1.clientX - touch2.clientX
      const dy = touch1.clientY - touch2.clientY
      return Math.sqrt(dx * dx + dy * dy)
    }

    const handleTouchStart = (e: TouchEvent) => {
      if (e.touches.length === 2) {
        lastTouchDistance.current = getTouchDistance(e.touches)
      }
    }

    const handleTouchMove = (e: TouchEvent) => {
      if (e.touches.length === 2 && lastTouchDistance.current !== null) {
        e.preventDefault()
        const currentDistance = getTouchDistance(e.touches)
        const delta = (currentDistance - lastTouchDistance.current) * 0.01
        const newZoom = Math.max(1, Math.min(3, zoom + delta))
        onZoomChange(newZoom)
        lastTouchDistance.current = currentDistance
      }
    }

    const handleTouchEnd = () => {
      lastTouchDistance.current = null
    }

    container.addEventListener("wheel", handleWheel, { passive: false })
    container.addEventListener("touchstart", handleTouchStart, { passive: true })
    container.addEventListener("touchmove", handleTouchMove, { passive: false })
    container.addEventListener("touchend", handleTouchEnd, { passive: true })

    return () => {
      container.removeEventListener("wheel", handleWheel)
      container.removeEventListener("touchstart", handleTouchStart)
      container.removeEventListener("touchmove", handleTouchMove)
      container.removeEventListener("touchend", handleTouchEnd)
    }
  }, [zoom, onZoomChange])

  const handleMarkerClick = (node: NodeData, event: React.MouseEvent) => {
    const rect = (event.target as HTMLElement).getBoundingClientRect()
    setSelectedNode(node)
    setTooltipPosition({
      x: rect.left + rect.width / 2,
      y: rect.top,
    })
  }

  const handleCloseTooltip = () => {
    setSelectedNode(null)
    setTooltipPosition(null)
  }

  if (loading) {
    return <WorldMapSkeleton />
  }

  if (error) {
    return (
      <div className="relative w-full h-full flex items-center justify-center">
        <div className="text-red-400">Error: {error}</div>
      </div>
    )
  }

  return (
    <div ref={containerRef} className="relative w-full h-full">
      <ComposableMap
        projection="geoMercator"
        projectionConfig={{
          scale: 147,
          center: [0, 20],
        }}
        className="w-full h-full"
        style={{ width: "100%", height: "100%" }}
      >
        <ZoomableGroup zoom={zoom} center={[0, 20]}>
          <Geographies geography={geoUrl}>
            {({ geographies }) =>
              geographies.map((geo) => (
                <Geography
                  key={geo.rsmKey}
                  geography={geo}
                  fill="#2a2a2a"
                  stroke="#1a1a1a"
                  strokeWidth={0.5}
                  style={{
                    default: { outline: "none" },
                    hover: { outline: "none", fill: "#333333" },
                    pressed: { outline: "none" },
                  }}
                />
              ))
            }
          </Geographies>

          {nodesData.map((node, index) => {
            const asNumber = node.as.split(" ")[0]
            const nodeColor = nodeColors[asNumber] || "#a855f7"

            return (
              <Marker key={index} coordinates={[node.lon, node.lat]}>
                <g
                  onClick={(e) => handleMarkerClick(node, e)}
                  style={{ cursor: "pointer" }}
                  className="hover:opacity-80 transition-opacity"
                >
                  <circle
                    r={6}
                    fill={nodeColor}
                    stroke="rgba(255, 255, 255, 0.3)"
                    strokeWidth={1.5}
                    style={{ filter: `drop-shadow(0 0 8px ${nodeColor}80)` }}
                  />
                </g>
              </Marker>
            )
          })}
        </ZoomableGroup>
      </ComposableMap>

      {selectedNode && tooltipPosition && (
        <div
          className="fixed z-50 pointer-events-auto"
          style={{
            left: `${tooltipPosition.x}px`,
            top: `${tooltipPosition.y}px`,
            transform: "translate(-50%, calc(-100% - 10px))",
          }}
        >
          <div className="bg-zinc-900 border border-zinc-700 rounded-lg p-3 shadow-xl min-w-[200px]">
            <div className="flex items-start justify-between mb-2">
              <div className="font-semibold text-sm text-white">{selectedNode.noder.moniker}</div>
              <button onClick={handleCloseTooltip} className="text-gray-400 hover:text-white -mt-1 -mr-1 text-lg">
                ×
              </button>
            </div>
            <div className="space-y-1 text-xs text-gray-400">
              <div>
                <span className="font-medium">ISP:</span> {selectedNode.isp}
              </div>
              <div>
                <span className="font-medium">Location:</span> {selectedNode.city}, {selectedNode.country}
              </div>
              <div>
                <span className="font-medium">IP:</span> {selectedNode.ip}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
