"use client"

import { NodeStatus } from "./node-status"
import type { TableNode } from "@/lib/types"

interface MobileCardsProps {
  nodes: TableNode[]
  copiedUrl: string | null
  onCopyUrl: (url: string) => void
}

export function MobileCards({ nodes, copiedUrl, onCopyUrl }: MobileCardsProps) {
  return (
    <div className="lg:hidden space-y-4">
      {nodes.map((node, index) => (
        <div key={index} className="border border-zinc-800 rounded-xl p-4 space-y-3">
          <div className="space-y-2">
            {node.statuses.map((status, idx) => (
              <NodeStatus
                key={idx}
                status={status}
                countryCode={node.countryCode}
                copiedUrl={copiedUrl}
                onCopyUrl={onCopyUrl}
              />
            ))}
          </div>

          <div>
            <div className="text-xs text-gray-500 mb-1">Node</div>
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 rounded-full bg-zinc-700 flex items-center justify-center text-xs text-gray-400">
                {node.moniker.charAt(0).toUpperCase()}
              </div>
              <span className="text-sm">{node.moniker}</span>
            </div>
          </div>

          <div className="flex gap-6">
            <div>
              <div className="text-xs text-gray-500 mb-1">Block history</div>
              <div className="flex items-center gap-2 text-blue-500">
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <path d="M12 2L2 7l10 5 10-5-10-5z" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  <path d="M2 17l10 5 10-5" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  <path d="M2 12l10 5 10-5" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                <span className="text-sm">{node.uptime}</span>
              </div>
            </div>

            <div>
              <div className="text-xs text-gray-500 mb-1">Indexation</div>
              <div className="flex items-center gap-2">
                <div
                  className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                    node.tx_index === "on" ? "border-green-500" : "border-gray-600"
                  }`}
                >
                  {node.tx_index === "on" && <div className="w-2 h-2 rounded-full bg-green-500"></div>}
                </div>
                <span className="text-sm capitalize">{node.tx_index}</span>
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}
