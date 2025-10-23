export interface NodeData {
  noder: {
    moniker: string
    address: string
  }
  country: string
  city: string
  lat: number
  lon: number
  isp: string
  as: string
  ip: string
}

export interface LocationData {
  status: string
  country: string
  city: string
  flag: string
  url: string
  node: string
  blockHistory: string
  indexation: "On" | "Off"
}

export interface CountryDistribution {
  name: string
  value: number
  color: string
}

export interface RPCNode {
  noder: {
    moniker: string
    address: string
  }
  rpcIp?: string
  grpcIp?: string
  apiIp?: string
  evmIp?: string
  uptime: string
  tx_index: "on" | "off"
}

export interface PeerNode {
  noder: {
    moniker: string
    address: string
  }
  peer: string
}

export interface NetworkData {
  rpcs: {
    cosmos: RPCNode[]
    evm: RPCNode[]
  }
  peers: {
    cosmos: PeerNode[]
    evm: PeerNode[]
  }
}

export interface TableNode {
  moniker: string
  address: string
  statuses: Array<{ type: string; ip: string }>
  uptime: string
  tx_index: "on" | "off"
  country: string
  countryCode: string
  city: string
}
