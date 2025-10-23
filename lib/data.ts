import type { NodeData } from "./types"
import { generateColors } from "./utils"

export const nodesData: NodeData[] = [
  {
    noder: {
      moniker: "grove-xrplevm-mainnet-validator2",
      address: "A08CB959CB2FB182A5C495670ABCD9B9C5A3BBFE",
    },
    country: "United States",
    city: "Kent",
    lat: 47.3798,
    lon: -122.2893,
    isp: "The Constant Company",
    as: "AS20473 The Constant Company, LLC",
    ip: "104.238.152.26",
  },
  {
    noder: {
      moniker: "grove-xrplevm-mainnet-validator1",
      address: "D23BCE2020F51D65AAF1098ED829EF7292BA24DD",
    },
    country: "United States",
    city: "Elk Grove Village",
    lat: 42.0048,
    lon: -87.9954,
    isp: "The Constant Company",
    as: "AS20473 The Constant Company, LLC",
    ip: "144.202.52.147",
  },
  {
    noder: {
      moniker: "BonyNode",
      address: "5ED2790E772EFADE951CEE13DB193809627C2AD2",
    },
    country: "Germany",
    city: "Falkenstein",
    lat: 50.4777,
    lon: 12.3649,
    isp: "Hetzner Online GmbH",
    as: "AS24940 Hetzner Online GmbH",
    ip: "46.4.23.120",
  },
  {
    noder: {
      moniker: "CumuloRPC",
      address: "1F41DD698AF24DDDDAC3802F3B01DFCE79AC18F8",
    },
    country: "United States",
    city: "St Louis",
    lat: 38.6287,
    lon: -90.1988,
    isp: "velia.net",
    as: "AS30083 velia.net",
    ip: "148.72.141.192",
  },
  {
    noder: {
      moniker: "range-xrp-main",
      address: "494F8AE47248D50E666F197997F4BEE5B8EF2B38",
    },
    country: "Lithuania",
    city: "Šiauliai",
    lat: 55.9349,
    lon: 23.3137,
    isp: "UAB Cherry Servers",
    as: "AS16125 UAB Cherry Servers",
    ip: "46.166.162.28",
  },
  {
    noder: {
      moniker: "CumuloRPC",
      address: "A00ADEC6F8367D04F992A00BD69521DC14628846",
    },
    country: "Canada",
    city: "Beauharnois",
    lat: 45.3161,
    lon: -73.8736,
    isp: "OVH SAS",
    as: "AS16276 OVH SAS",
    ip: "54.39.128.229",
  },
  {
    noder: {
      moniker: "ContributionDAO",
      address: "1A8719DAF602F5A0433D68382F9D786A9E750C08",
    },
    country: "Singapore",
    city: "Singapore",
    lat: 1.27994,
    lon: 103.849,
    isp: "OVH SAS",
    as: "AS16276 OVH SAS",
    ip: "15.235.228.165",
  },
  {
    noder: {
      moniker: "xrplevm_live",
      address: "3799378B7440D88601ED57E6FDCBD9B62D88289B",
    },
    country: "United States",
    city: "Buffalo",
    lat: 42.8864,
    lon: -78.8784,
    isp: "DataWagon LLC",
    as: "AS27176 DataWagon LLC",
    ip: "104.219.232.138",
  },
  {
    noder: {
      moniker: "CumuloArchive",
      address: "ADB03DA9138861B32321EB71E5ECDFD20049B3BD",
    },
    country: "United States",
    city: "St Louis",
    lat: 38.6287,
    lon: -90.1988,
    isp: "velia.net",
    as: "AS30083 velia.net",
    ip: "148.72.141.14",
  },
]

export function getASDistribution() {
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

export function getAllASGroups() {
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

export function getNodeColors(): Record<string, string> {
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
