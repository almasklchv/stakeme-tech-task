"use client"

import { Copy, Check } from "lucide-react"
import Flag from "react-world-flags"

interface NodeStatusProps {
  status: { type: string; ip: string }
  countryCode: string
  copiedUrl: string | null
  onCopyUrl: (url: string) => void
}

export function NodeStatus({ status, countryCode, copiedUrl, onCopyUrl }: NodeStatusProps) {
  return (
    <div className="flex items-center gap-3">
      <span className="text-sm font-medium min-w-[70px]">{status.type}</span>
      <Flag code={countryCode} className="w-6 h-4 object-cover rounded flex-shrink-0" />
      <span className="text-sm text-gray-400 flex-1 break-all">{status.ip}</span>
      <button
        onClick={() => onCopyUrl(status.ip)}
        className="text-gray-500 hover:text-gray-300 transition-colors flex-shrink-0"
      >
        {copiedUrl === status.ip ? (
          <Check className="w-4 h-4 text-green-500" />
        ) : (
          <Copy className="w-4 h-4" />
        )}
      </button>
    </div>
  )
}
