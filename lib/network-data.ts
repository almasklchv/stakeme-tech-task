import type { NetworkData, TableNode } from "./types"
import { nodesData } from "./data"
import { getCountryCode } from "./country-codes"

export const networkData: NetworkData = {
  rpcs: {
    cosmos: [
      {
        noder: {
          moniker: "grove-xrplevm-mainnet-validator2",
          address: "A08CB959CB2FB182A5C495670ABCD9B9C5A3BBFE",
        },
        rpcIp: "104.238.152.26:26657",
        uptime: "2764657",
        tx_index: "on",
      },
      {
        noder: {
          moniker: "grove-xrplevm-mainnet-validator1",
          address: "D23BCE2020F51D65AAF1098ED829EF7292BA24DD",
        },
        rpcIp: "144.202.52.147:26657",
        uptime: "2764657",
        tx_index: "on",
      },
      {
        noder: {
          moniker: "BonyNode",
          address: "5ED2790E772EFADE951CEE13DB193809627C2AD2",
        },
        rpcIp: "46.4.23.120:33057",
        uptime: "2764657",
        tx_index: "on",
      },
      {
        noder: {
          moniker: "CumuloRPC",
          address: "1F41DD698AF24DDDDAC3802F3B01DFCE79AC18F8",
        },
        rpcIp: "148.72.141.192:26637",
        uptime: "2764657",
        apiIp: "148.72.141.192:1317",
        tx_index: "on",
      },
      {
        noder: {
          moniker: "range-xrp-main",
          address: "494F8AE47248D50E666F197997F4BEE5B8EF2B38",
        },
        rpcIp: "46.166.162.28:26657",
        uptime: "2764668",
        tx_index: "on",
      },
    ],
    evm: [
      {
        noder: {
          moniker: "grove-xrplevm-mainnet-validator2",
          address: "A08CB959CB2FB182A5C495670ABCD9B9C5A3BBFE",
        },
        evmIp: "104.238.152.26:8545",
        uptime: "2764657",
        tx_index: "on",
      },
      {
        noder: {
          moniker: "grove-xrplevm-mainnet-validator1",
          address: "D23BCE2020F51D65AAF1098ED829EF7292BA24DD",
        },
        evmIp: "144.202.52.147:8545",
        uptime: "2764657",
        tx_index: "on",
      },
      {
        noder: {
          moniker: "CumuloRPC",
          address: "1F41DD698AF24DDDDAC3802F3B01DFCE79AC18F8",
        },
        evmIp: "148.72.141.192:8546",
        uptime: "2764657",
        tx_index: "on",
      },
    ],
  },
  peers: {
    cosmos: [
      {
        noder: {
          moniker: "grove-xrplevm-mainnet-validator2",
          address: "A08CB959CB2FB182A5C495670ABCD9B9C5A3BBFE",
        },
        peer: "9d82d7d62c14b9a4d3f2309f5b33f193d85d619b@104.238.152.26:26656",
      },
      {
        noder: {
          moniker: "grove-xrplevm-mainnet-validator1",
          address: "D23BCE2020F51D65AAF1098ED829EF7292BA24DD",
        },
        peer: "3fb04a9f1529ef7dd78542c83d414446d98bc0bf@144.202.52.147:26656",
      },
      {
        noder: {
          moniker: "BonyNode",
          address: "5ED2790E772EFADE951CEE13DB193809627C2AD2",
        },
        peer: "29278d9b49ef5ef24e1221d3c22786618d1bbc88@46.4.23.120:33056",
      },
      {
        noder: {
          moniker: "CumuloRPC",
          address: "1F41DD698AF24DDDDAC3802F3B01DFCE79AC18F8",
        },
        peer: "ffeaf35f1131cf4b41de1ba20a86165701f85bc7@148.72.141.192:26636",
      },
      {
        noder: {
          moniker: "range-xrp-main",
          address: "494F8AE47248D50E666F197997F4BEE5B8EF2B38",
        },
        peer: "981804c5345212dcdde250774f0bd4e51646ff4d@46.166.162.28:26656",
      },
    ],
    evm: [],
  },
}

function getCountryInfoByIp(ip: string): { country: string; countryCode: string; city: string } {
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

export function getTableNodes(type: "cosmos" | "evm", mode: "rpcs" | "peers"): TableNode[] {
  if (mode === "peers") {
    return networkData.peers[type].map((node) => {
      const peerIp = node.peer.split("@")[1]
      const countryInfo = getCountryInfoByIp(peerIp)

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
    const countryInfo = getCountryInfoByIp(primaryIp)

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
