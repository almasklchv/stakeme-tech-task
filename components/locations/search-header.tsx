"use client"

import { Search } from "lucide-react"
import { Input } from "@/components/ui/input"

interface SearchHeaderProps {
  searchQuery: string
  onSearchChange: (query: string) => void
}

export function SearchHeader({ searchQuery, onSearchChange }: SearchHeaderProps) {
  return (
    <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-6 gap-4">
      <h2 className="text-xl font-normal">Locations</h2>

      <div className="relative lg:w-80">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
        <Input
          placeholder="Search node"
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          className="pl-10 bg-transparent border-zinc-800 text-white placeholder:text-gray-600"
        />
      </div>
    </div>
  )
}
