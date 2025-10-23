"use client"

import { Copy, Check, ChevronDown } from "lucide-react"
import { Button } from "@/components/ui/button"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"

interface FilterControlsProps {
  activeTab: "rpcs" | "peers"
  networkType: "cosmos" | "evm"
  copiedAll: boolean
  onTabChange: (tab: "rpcs" | "peers") => void
  onNetworkTypeChange: (type: "cosmos" | "evm") => void
  onCopyAll: () => void
}

export function FilterControls({
  activeTab,
  networkType,
  copiedAll,
  onTabChange,
  onNetworkTypeChange,
  onCopyAll,
}: FilterControlsProps) {
  return (
    <div className="flex items-center justify-between mb-6">
      <div className="flex gap-2">
        <Button
          onClick={() => onTabChange("rpcs")}
          className={`rounded-full px-6 ${
            activeTab === "rpcs"
              ? "bg-white text-black hover:bg-gray-200"
              : "bg-transparent text-white hover:bg-zinc-800 border border-zinc-800"
          }`}
        >
          RPC
        </Button>
        <Button
          onClick={() => onTabChange("peers")}
          className={`rounded-full px-6 ${
            activeTab === "peers"
              ? "bg-white text-black hover:bg-gray-200"
              : "bg-transparent text-white hover:bg-zinc-800 border border-zinc-800"
          }`}
        >
          Peers
        </Button>
        <Button
          onClick={onCopyAll}
          className="lg:hidden rounded-full px-4 bg-transparent text-white hover:bg-zinc-800 border border-zinc-800"
        >
          {copiedAll ? <Check className="w-4 h-4 mr-2 text-green-500" /> : <Copy className="w-4 h-4 mr-2" />}
        </Button>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button className="rounded-full px-4 bg-zinc-800 text-white hover:bg-zinc-700 capitalize">
              {networkType} <ChevronDown className="w-4 h-4 ml-2" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent className="bg-zinc-900 border-zinc-800 text-white">
            <DropdownMenuItem onClick={() => onNetworkTypeChange("cosmos")} className="hover:bg-zinc-800 cursor-pointer">
              Cosmos
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => onNetworkTypeChange("evm")} className="hover:bg-zinc-800 cursor-pointer">
              EVM
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>

      <Button
        onClick={onCopyAll}
        className="hidden lg:flex items-center gap-2 bg-zinc-900 hover:bg-zinc-800 text-white rounded-full px-4"
      >
        Copy all
        {copiedAll ? <Check className="w-4 h-4 text-green-500" /> : <Copy className="w-4 h-4" />}
      </Button>
    </div>
  )
}
