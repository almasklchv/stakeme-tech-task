import type { NodeData } from "./types"
import { generateColors } from "./utils"

export async function fetchNodesData(): Promise<NodeData[]> {
  try {
    const response = await fetch('/api/nodes', {
      next: { 
        revalidate: 30,
        tags: ['nodes-data']
      }
    })
    if (!response.ok) {
      throw new Error(`Failed to fetch nodes data: ${response.status}`)
    }
    const data = await response.json()
    return data as NodeData[]
  } catch (error) {
    console.error("Error fetching nodes data:", error)
    throw error
  }
}

export function getASDistribution(nodesData: NodeData[]) {
  const asGroups: Record<string, { isp: string; count: number }> = {}

  nodesData.forEach((node) => {
    const asNumber = node.as.split(" ")[0]
    if (!asGroups[asNumber]) {
      asGroups[asNumber] = { isp: node.isp, count: 0 }
    }
    asGroups[asNumber].count++
  })

  const sortedGroups = Object.entries(asGroups)
    .map(([as, data]) => ({
      as,
      name: data.isp,
      value: data.count,
    }))
    .sort((a, b) => b.value - a.value)

  const top6 = sortedGroups.slice(0, 6)
  const totalNodes = nodesData.length

  const colors = generateColors(top6.length)

  return {
    chartData: top6.map((item, index) => ({
      name: item.name,
      value: item.value,
      percentage: ((item.value / totalNodes) * 100).toFixed(1),
      color: colors[index],
    })),
    totalNodes,
    totalGroups: sortedGroups.length,
  }
}

export function getAllASGroups(nodesData: NodeData[]) {
  const asGroups: Record<string, { isp: string; count: number }> = {}

  nodesData.forEach((node) => {
    const asNumber = node.as.split(" ")[0]
    if (!asGroups[asNumber]) {
      asGroups[asNumber] = { isp: node.isp, count: 0 }
    }
    asGroups[asNumber].count++
  })

  const totalNodes = nodesData.length
  const sortedGroups = Object.entries(asGroups)
    .map(([as, data]) => ({
      as,
      name: data.isp,
      count: data.count,
    }))
    .sort((a, b) => b.count - a.count)

  const colors = generateColors(sortedGroups.length)

  return sortedGroups.map((item, index) => ({
    ...item,
    percentage: ((item.count / totalNodes) * 100).toFixed(1),
    color: colors[index],
  }))
}

export function getNodeColors(nodesData: NodeData[]): Record<string, string> {
  const asGroups: Record<string, { isp: string; count: number }> = {}

  nodesData.forEach((node) => {
    const asNumber = node.as.split(" ")[0]
    if (!asGroups[asNumber]) {
      asGroups[asNumber] = { isp: node.isp, count: 0 }
    }
    asGroups[asNumber].count++
  })

  const sortedGroups = Object.entries(asGroups)
    .map(([as]) => as)
    .sort((a, b) => asGroups[b].count - asGroups[a].count)

  const colors = generateColors(sortedGroups.length)

  const colorMap: Record<string, string> = {}
  sortedGroups.forEach((as, index) => {
    colorMap[as] = colors[index]
  })

  return colorMap
}
