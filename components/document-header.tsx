"use client"

import { Info, Cloud, MoreHorizontal, ExternalLink, Edit } from "lucide-react"
import { Button } from "@/components/ui/button"

export function DocumentHeader() {
  return (
    <div className="flex items-center justify-between px-6 py-3 border-b border-gray-200 bg-white sticky top-0 z-20 flex-shrink-0">
      <div className="flex items-center gap-3 min-w-0">
        <h1 className="text-lg font-medium text-gray-900 truncate">
          Olga Tellis v. Bombay Municipal Corporation (1985).docx
        </h1>
        <Button variant="ghost" size="sm" className="p-1 flex-shrink-0">
          <Info className="w-4 h-4 text-gray-500" />
        </Button>
        <div className="flex items-center gap-2 text-sm text-gray-500 flex-shrink-0">
          <Cloud className="w-4 h-4" />
          <span>Saved</span>
        </div>
      </div>
      <div className="flex items-center gap-2 flex-shrink-0">
        <Button variant="ghost" size="sm" className="p-2">
          <ExternalLink className="w-4 h-4" />
        </Button>
        <Button variant="ghost" size="sm" className="p-2">
          <Edit className="w-4 h-4" />
        </Button>
        <Button variant="ghost" size="sm" className="p-2">
          <MoreHorizontal className="w-4 h-4" />
        </Button>
      </div>
    </div>
  )
}
