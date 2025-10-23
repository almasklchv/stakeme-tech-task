"use client"

import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { NodeStatus } from "./node-status"
import type { TableNode } from "@/lib/types"

interface DesktopTableProps {
  nodes: TableNode[]
  sortColumn: "uptime" | "tx_index" | null
  sortDirection: "asc" | "desc"
  copiedUrl: string | null
  onSort: (column: "uptime" | "tx_index") => void
  onCopyUrl: (url: string) => void
}

export function DesktopTable({
  nodes,
  sortColumn,
  sortDirection,
  copiedUrl,
  onSort,
  onCopyUrl,
}: DesktopTableProps) {
  return (
    <div className="hidden lg:block border border-zinc-800 rounded-xl overflow-hidden">
      <Table className="w-full">
        <TableHeader>
          <TableRow className="border-b border-zinc-800 hover:bg-transparent">
            <TableHead className="text-left p-4 text-sm font-normal text-gray-400">Status, Location</TableHead>
            <TableHead className="text-left p-4 text-sm font-normal text-gray-400">Node</TableHead>
            <TableHead
              onClick={() => onSort("uptime")}
              className="text-left p-4 text-sm font-normal text-gray-400 cursor-pointer hover:text-gray-300 transition-colors"
            >
              Block history {sortColumn === "uptime" ? (sortDirection === "desc" ? "⌄" : "⌃") : "⌄"}
            </TableHead>
            <TableHead
              onClick={() => onSort("tx_index")}
              className="text-left p-4 text-sm font-normal text-gray-400 cursor-pointer hover:text-gray-300 transition-colors"
            >
              Indexation {sortColumn === "tx_index" ? (sortDirection === "desc" ? "⌄" : "⌃") : "⌄"}
            </TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {nodes.map((node, index) => (
            <TableRow key={index} className="border-b border-zinc-800 last:border-0 hover:bg-transparent">
              <TableCell className="p-4">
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
              </TableCell>
              <TableCell className="p-4">
                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 rounded-full bg-zinc-700 flex items-center justify-center text-xs text-gray-400">
                    {node.moniker.charAt(0).toUpperCase()}
                  </div>
                  <span className="text-sm">{node.moniker}</span>
                </div>
              </TableCell>
              <TableCell className="p-4">
                <div className="flex items-center gap-2 text-blue-500">
                  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                    <path
                      d="M12 2L2 7l10 5 10-5-10-5z"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path d="M2 17l10 5 10-5" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    <path d="M2 12l10 5 10-5" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  <span className="text-sm">{node.uptime}</span>
                </div>
              </TableCell>
              <TableCell className="p-4">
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
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  )
}
