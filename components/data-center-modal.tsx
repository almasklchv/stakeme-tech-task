"use client"

import { useState } from "react"
import { ChevronLeft, ChevronRight, ChevronsLeft, ChevronsRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog"
import { getAllASGroups } from "@/lib/map-data"
import { DataCenterModalSkeleton } from "@/components/skeletons"
import { useData } from "@/components/data-provider"

interface DataCenterModalProps {
  isOpen: boolean
  onClose: () => void
}

export function DataCenterModal({ isOpen, onClose }: DataCenterModalProps) {
  const { nodesData, loading, error } = useData()
  const [currentPage, setCurrentPage] = useState(1)
  const itemsPerPage = 5

  const allGroups = nodesData.length > 0 ? getAllASGroups(nodesData) : []
  const totalPages = Math.ceil(allGroups.length / itemsPerPage)
  const startIndex = (currentPage - 1) * itemsPerPage
  const endIndex = startIndex + itemsPerPage
  const currentItems = allGroups.slice(startIndex, endIndex)

  const handlePageChange = (page: number) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page)
    }
  }

  const getPageNumbers = () => {
    const pages = []
    for (let i = 1; i <= Math.min(totalPages, 3); i++) {
      pages.push(i)
    }
    return pages
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="bg-zinc-950 border-zinc-800 text-white max-w-3xl lg:max-w-4xl p-0">
        <DialogTitle className="sr-only">Node Data Centers</DialogTitle>
        <DialogDescription className="sr-only">
          View all autonomous system groups and their distribution across the network
        </DialogDescription>
        <div className="p-6 lg:p-8">
          <div className="mb-8">
            <h2 className="text-xl lg:text-2xl font-normal">Node Data centers</h2>
          </div>

          {loading ? (
            <DataCenterModalSkeleton />
          ) : error ? (
            <div className="flex items-center justify-center h-32">
              <div className="text-red-400">Error: {error}</div>
            </div>
          ) : (
            <>
              <div className="hidden lg:grid lg:grid-cols-3 gap-6 mb-8">
                {currentItems.map((center, index) => (
                  <div key={center.as} className="flex items-center gap-4 p-4 rounded-xl bg-zinc-900/50">
                    <span className="text-2xl text-gray-500">{startIndex + index + 1}</span>
                    <div className="w-6 h-6 rounded-full" style={{ backgroundColor: center.color }}></div>
                    <span className="flex-1 text-sm">{center.name}</span>
                    <span className="px-3 py-1 rounded-full bg-zinc-800 text-xs text-gray-400">{center.percentage}%</span>
                  </div>
                ))}
              </div>

              <div className="lg:hidden space-y-3 mb-8">
                {currentItems.map((center, index) => (
                  <div key={center.as} className="flex items-center gap-3 p-3 rounded-xl bg-zinc-900/50">
                    <span className="text-lg text-gray-500">{startIndex + index + 1}</span>
                    <div className="w-5 h-5 rounded-full" style={{ backgroundColor: center.color }}></div>
                    <span className="flex-1 text-sm">{center.name}</span>
                    <span className="px-2.5 py-1 rounded-full bg-zinc-800 text-xs text-gray-400">{center.percentage}%</span>
                  </div>
                ))}
              </div>

              <div className="flex items-center justify-center gap-2">
                <Button
                  size="icon"
                  variant="ghost"
                  className="w-8 h-8 text-gray-400 hover:text-white hover:bg-zinc-800"
                  onClick={() => handlePageChange(1)}
                  disabled={currentPage === 1}
                >
                  <ChevronsLeft className="w-4 h-4" />
                </Button>
                <Button
                  size="icon"
                  variant="ghost"
                  className="w-8 h-8 text-gray-400 hover:text-white hover:bg-zinc-800"
                  onClick={() => handlePageChange(currentPage - 1)}
                  disabled={currentPage === 1}
                >
                  <ChevronLeft className="w-4 h-4" />
                </Button>
                {getPageNumbers().map((page) => (
                  <Button
                    key={page}
                    size="icon"
                    className={`w-8 h-8 ${
                      currentPage === page
                        ? "bg-zinc-800 hover:bg-zinc-700 text-white"
                        : "bg-transparent hover:bg-zinc-800 text-gray-400 hover:text-white"
                    }`}
                    onClick={() => handlePageChange(page)}
                  >
                    {page}
                  </Button>
                ))}
                <Button
                  size="icon"
                  variant="ghost"
                  className="w-8 h-8 text-gray-400 hover:text-white hover:bg-zinc-800"
                  onClick={() => handlePageChange(currentPage + 1)}
                  disabled={currentPage === totalPages}
                >
                  <ChevronRight className="w-4 h-4" />
                </Button>
                <Button
                  size="icon"
                  variant="ghost"
                  className="w-8 h-8 text-gray-400 hover:text-white hover:bg-zinc-800"
                  onClick={() => handlePageChange(totalPages)}
                  disabled={currentPage === totalPages}
                >
                  <ChevronsRight className="w-4 h-4" />
                </Button>
              </div>
            </>
          )}
        </div>
      </DialogContent>
    </Dialog>
  )
}
