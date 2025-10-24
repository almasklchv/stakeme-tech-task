"use client"

import React, { createContext, useContext, useEffect, useState, useRef } from 'react'
import { fetchNodesData } from '@/lib/map-data'
import { fetchNetworkData } from '@/lib/network-data'
import type { NodeData } from '@/lib/types'
import type { NetworkData } from '@/lib/types'

interface DataContextType {
  nodesData: NodeData[]
  networkData: NetworkData | null
  loading: boolean
  error: string | null
  refetch: () => Promise<void>
  isRefreshing: boolean
  lastUpdated: Date | null
}

const DataContext = createContext<DataContextType | undefined>(undefined)

const REVALIDATION_INTERVAL = 30000
const RETRY_DELAY = 5000

export function DataProvider({ children }: { children: React.ReactNode }) {
  const [nodesData, setNodesData] = useState<NodeData[]>([])
  const [networkData, setNetworkData] = useState<NetworkData | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [isRefreshing, setIsRefreshing] = useState(false)
  const [lastUpdated, setLastUpdated] = useState<Date | null>(null)
  
  const intervalRef = useRef<NodeJS.Timeout | null>(null)
  const retryTimeoutRef = useRef<NodeJS.Timeout | null>(null)

  const fetchAllData = async (isRefresh = false) => {
    try {
      if (isRefresh) {
        setIsRefreshing(true)
      } else {
        setLoading(true)
      }
      setError(null)
      
      const [nodes, network] = await Promise.all([
        fetchNodesData(),
        fetchNetworkData()
      ])
      
      setNodesData(nodes)
      setNetworkData(network)
      setLastUpdated(new Date())
      
      if (retryTimeoutRef.current) {
        clearTimeout(retryTimeoutRef.current)
        retryTimeoutRef.current = null
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load data')
      console.error('Error loading data:', err)
      
      if (!retryTimeoutRef.current) {
        retryTimeoutRef.current = setTimeout(() => {
          fetchAllData(isRefresh)
        }, RETRY_DELAY)
      }
    } finally {
      setLoading(false)
      setIsRefreshing(false)
    }
  }

  const refetch = async () => {
    await fetchAllData(true)
  }

  useEffect(() => {
    fetchAllData()

    intervalRef.current = setInterval(() => {
      fetchAllData(true)
    }, REVALIDATION_INTERVAL)

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current)
      }
      if (retryTimeoutRef.current) {
        clearTimeout(retryTimeoutRef.current)
      }
    }
  }, [])

  return (
    <DataContext.Provider value={{
      nodesData,
      networkData,
      loading,
      error,
      refetch,
      isRefreshing,
      lastUpdated
    }}>
      {children}
    </DataContext.Provider>
  )
}

export function useData() {
  const context = useContext(DataContext)
  if (context === undefined) {
    throw new Error('useData must be used within a DataProvider')
  }
  return context
}
