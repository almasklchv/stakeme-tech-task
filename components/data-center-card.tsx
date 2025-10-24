"use client"

import { Button } from "@/components/ui/button"
import { PieChart, Pie, Cell, ResponsiveContainer } from "recharts"
import { getASDistribution } from "@/lib/map-data"
import { DataCenterCardSkeleton } from "@/components/skeletons"
import { useData } from "@/components/data-provider"

interface DataCenterCardProps {
  onViewAll: () => void
}

export function DataCenterCard({ onViewAll }: DataCenterCardProps) {
  const { nodesData, loading, error } = useData()
  
  if (loading) {
    return <DataCenterCardSkeleton />
  }

  if (error) {
    return (
      <div className="bg-zinc-900/90 backdrop-blur-sm rounded-2xl p-6 w-full lg:w-[320px]">
        <div className="flex items-center justify-center h-32">
          <div className="text-red-400">Error: {error}</div>
        </div>
      </div>
    )
  }

  const { chartData, totalGroups } = getASDistribution(nodesData)

  return (
    <div className="bg-zinc-900/90 backdrop-blur-sm rounded-2xl p-6 w-full lg:w-[320px]">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-lg font-normal">Node Data center</h2>
        <div className="flex items-center gap-2">
          <div className="flex">
            <div className="w-3 h-3 rounded-full bg-purple-500"></div>
            <div className="w-3 h-3 rounded-full bg-blue-500 -ml-1"></div>
            <div className="w-3 h-3 rounded-full bg-cyan-500 -ml-1"></div>
          </div>
          <span className="text-2xl font-light">{totalGroups}</span>
        </div>
      </div>

      <div className="flex items-center gap-6 mb-6">
        <div className="w-32 h-32">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={chartData}
                cx="50%"
                cy="50%"
                innerRadius={40}
                outerRadius={60}
                paddingAngle={2}
                dataKey="value"
                stroke="none"
                strokeWidth={0}
              >
                {chartData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} stroke="none" />
                ))}
              </Pie>
            </PieChart>
          </ResponsiveContainer>
        </div>

        <div className="flex-1 space-y-2">
          {chartData.map((item, index) => (
            <div key={index} className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full" style={{ backgroundColor: item.color }}></div>
              <span className="text-sm text-gray-400">{item.name}</span>
            </div>
          ))}
        </div>
      </div>

      <Button onClick={onViewAll} className="w-full bg-zinc-800 hover:bg-zinc-700 text-white rounded-full">
        View all centers
      </Button>
    </div>
  )
}
