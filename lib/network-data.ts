import type { NetworkData, TableNode, NodeData } from "./types"
import { fetchNodesData } from "./map-data"
import { getCountryCode } from "./country-codes"

export async function fetchNetworkData(): Promise<NetworkData> {
  try {
    const response = await fetch('/api/network-data', {
      next: { 
        revalidate: 30,
        tags: ['network-data']
      }
    })
    if (!response.ok) {
      throw new Error(`Failed to fetch network data: ${response.status}`)
    }
    const data = await response.json()
    return data as NetworkData
  } catch (error) {
    console.error("Error fetching network data:", error)
    throw error
  }
}

function getCountryInfoByIp(ip: string, nodesData: NodeData[]): { country: string; countryCode: string; city: string } {
  const cleanIp = ip.split(":")[0]
  const matchedNode = nodesData.find((node) => node.ip === cleanIp)

  if (matchedNode) {
    return {
      country: matchedNode.country,
      countryCode: getCountryCode(matchedNode.country),
      city: matchedNode.city,
    }
  }

  return { country: "Unknown", countryCode: "UN", city: "Unknown" }
}

export function getTableNodes(
  networkData: NetworkData, 
  nodesData: NodeData[], 
  type: "cosmos" | "evm", 
  mode: "rpcs" | "peers"
): TableNode[] {
  if (mode === "peers") {
    return networkData.peers[type].map((node) => {
      const peerIp = node.peer.split("@")[1]
      const countryInfo = getCountryInfoByIp(peerIp, nodesData)

      return {
        moniker: node.noder.moniker,
        address: node.noder.address,
        statuses: [{ type: "PEER", ip: node.peer }],
        uptime: "0",
        tx_index: "on",
        country: countryInfo.country,
        countryCode: countryInfo.countryCode,
        city: countryInfo.city,
      }
    })
  }

  return networkData.rpcs[type].map((node) => {
    const statuses: Array<{ type: string; ip: string }> = []

    if (node.rpcIp) statuses.push({ type: "RPC", ip: node.rpcIp })
    if (node.grpcIp) statuses.push({ type: "GRPC", ip: node.grpcIp })
    if (node.apiIp) statuses.push({ type: "REST", ip: node.apiIp })
    if (node.evmIp) statuses.push({ type: "EVM RPC", ip: node.evmIp })

    const primaryIp = node.rpcIp || node.grpcIp || node.apiIp || node.evmIp || ""
    const countryInfo = getCountryInfoByIp(primaryIp, nodesData)

    return {
      moniker: node.noder.moniker,
      address: node.noder.address,
      statuses,
      uptime: node.uptime,
      tx_index: node.tx_index,
      country: countryInfo.country,
      countryCode: countryInfo.countryCode,
      city: countryInfo.city,
    }
  })
}
