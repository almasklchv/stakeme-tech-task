"use client"

import {
  SearchHeader,
  FilterControls,
  DesktopTable,
  MobileCards,
  useLocations,
} from "@/components/locations"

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
    setActiveTab,
    setNetworkType,
    handleSort,
    setSearchQuery,
    handleCopyUrl,
    handleCopyAll,
  } = useLocations()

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