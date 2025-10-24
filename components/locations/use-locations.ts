"use client"

import { useState } from "react"
import { getTableNodes } from "@/lib/network-data"
import type { TableNode } from "@/lib/types"
import { useData } from "@/components/data-provider"

export function useLocations() {
  const { nodesData, networkData, loading, error } = useData()
  const [activeTab, setActiveTab] = useState<"rpcs" | "peers">("rpcs")
  const [networkType, setNetworkType] = useState<"cosmos" | "evm">("cosmos")
  const [sortColumn, setSortColumn] = useState<"uptime" | "tx_index" | null>(null)
  const [sortDirection, setSortDirection] = useState<"asc" | "desc">("desc")
  const [searchQuery, setSearchQuery] = useState("")
  const [copiedUrl, setCopiedUrl] = useState<string | null>(null)
  const [copiedAll, setCopiedAll] = useState(false)

  const nodes = networkData && nodesData.length > 0 
    ? getTableNodes(networkData, nodesData, networkType, activeTab)
    : []

  const handleSort = (column: "uptime" | "tx_index") => {
    if (sortColumn === column) {
      setSortDirection(sortDirection === "desc" ? "asc" : "desc")
    } else {
      setSortColumn(column)
      setSortDirection("desc")
    }
  }

  const filteredNodes = nodes.filter((node) => node.moniker?.toLowerCase().includes(searchQuery.toLowerCase()))

  const sortedNodes = [...filteredNodes].sort((a, b) => {
    if (sortColumn === "uptime") {
      const numA = Number.parseInt(a.uptime, 10)
      const numB = Number.parseInt(b.uptime, 10)
      return sortDirection === "desc" ? numB - numA : numA - numB
    }
    if (sortColumn === "tx_index") {
      return sortDirection === "desc" ? a.tx_index.localeCompare(b.tx_index) : b.tx_index.localeCompare(a.tx_index)
    }
    return 0
  })

  const handleCopyAll = async () => {
    const allUrls = nodes.flatMap((node) => node.statuses.map((s) => s.ip)).join("\n")
    await navigator.clipboard.writeText(allUrls)
    setCopiedAll(true)
    setTimeout(() => setCopiedAll(false), 2000)
  }

  const handleCopyUrl = async (url: string) => {
    await navigator.clipboard.writeText(url)
    setCopiedUrl(url)
    setTimeout(() => setCopiedUrl(null), 2000)
  }

  return {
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
  }
}
