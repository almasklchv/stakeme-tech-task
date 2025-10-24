"use client"

import {
  SearchHeader,
  FilterControls,
  DesktopTable,
  MobileCards,
  useLocations,
} from "@/components/locations"
import { LocationsSectionSkeleton } from "@/components/skeletons"

export function LocationsSection() {
  const {
    activeTab,
    networkType,
    sortColumn,
    sortDirection,
    searchQuery,
    copiedUrl,
    copiedAll,
    sortedNodes,
    loading,
    error,
    setActiveTab,
    setNetworkType,
    handleSort,
    setSearchQuery,
    handleCopyUrl,
    handleCopyAll,
  } = useLocations()

  if (loading) {
    return <LocationsSectionSkeleton />
  }

  if (error) {
    return (
      <div className="mt-8 flex items-center justify-center h-32">
        <div className="text-red-400">Error: {error}</div>
      </div>
    )
  }

  return (
    <div className="mt-8">
      <SearchHeader searchQuery={searchQuery} onSearchChange={setSearchQuery} />

      <FilterControls
        activeTab={activeTab}
        networkType={networkType}
        copiedAll={copiedAll}
        onTabChange={setActiveTab}
        onNetworkTypeChange={setNetworkType}
        onCopyAll={handleCopyAll}
      />

      <DesktopTable
        nodes={sortedNodes}
        sortColumn={sortColumn}
        sortDirection={sortDirection}
        copiedUrl={copiedUrl}
        onSort={handleSort}
        onCopyUrl={handleCopyUrl}
      />

      <MobileCards nodes={sortedNodes} copiedUrl={copiedUrl} onCopyUrl={handleCopyUrl} />
    </div>
  )
}