"use client"

import { ChevronRight, Send, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

const thumbnails = [
  { id: 1, active: true, title: "Cover Page" },
  { id: 2, active: false, title: "Constitutional Analysis" },
  { id: 3, active: false, title: "Legal Precedents" },
  { id: 4, active: false, title: "Conclusion" },
  { id: 5, active: false, title: "References" },
  { id: 6, active: false, title: "Appendix A" },
  { id: 7, active: false, title: "Appendix B" },
  { id: 8, active: false, title: "Bibliography" },
]

interface RightSidebarProps {
  onClose?: () => void
}

export function RightSidebar({ onClose }: RightSidebarProps) {
  return (
    <div className="w-64 sm:w-72 lg:w-64 h-screen overflow-hidden flex flex-col bg-white border-l border-gray-200">
      {/* Top Section - Tabs */}
      <div className="px-3 py-3 border-b border-gray-200 flex-shrink-0">
        <div className="flex items-center justify-between text-xs sm:text-sm text-gray-600">
          <span className="font-medium">Thumbnail</span>
          <span className="hidden sm:inline">Index</span>
          <span className="hidden sm:inline">Search</span>
          <div className="flex items-center gap-2">
            <ChevronRight className="w-4 h-4" />
            {onClose && (
              <button onClick={onClose} className="lg:hidden p-1 hover:bg-gray-100 rounded">
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Thumbnails Scroll */}
      <div className="flex-1 overflow-y-auto scrollbar-thin scrollbar-track-gray-100 scrollbar-thumb-gray-300 hover:scrollbar-thumb-gray-400">
        <div className="p-3 space-y-3">
          {thumbnails.map((thumb) => (
            <div
              key={thumb.id}
              className={`relative bg-white border-2 rounded-lg overflow-hidden cursor-pointer transition-colors ${
                thumb.active ? "border-blue-500" : "border-gray-200 hover:border-gray-300"
              }`}
            >
              {/* Thumbnail Preview */}
              <div className="aspect-[3/4] bg-gray-50 p-2">
                <div className="w-full h-full bg-white border border-gray-200 rounded shadow-sm p-2">
                  <div className="space-y-1">
                    <div className="h-0.5 sm:h-1 bg-gray-300 rounded w-3/4"></div>
                    <div className="h-0.5 sm:h-1 bg-gray-300 rounded w-full"></div>
                    <div className="h-0.5 sm:h-1 bg-gray-300 rounded w-2/3"></div>
                    <div className="space-y-0.5 mt-2">
                      <div className="flex gap-1">
                        <div className="w-1 sm:w-1.5 h-0.5 bg-gray-400 rounded"></div>
                        <div className="h-0.5 bg-gray-300 rounded flex-1"></div>
                      </div>
                      <div className="flex gap-1">
                        <div className="w-1 sm:w-1.5 h-0.5 bg-gray-400 rounded"></div>
                        <div className="h-0.5 bg-gray-300 rounded flex-1"></div>
                      </div>
                      <div className="flex gap-1">
                        <div className="w-1 sm:w-1.5 h-0.5 bg-gray-400 rounded"></div>
                        <div className="h-0.5 bg-gray-300 rounded flex-1"></div>
                      </div>
                    </div>
                    <div className="h-0.5 sm:h-1 bg-gray-300 rounded w-4/5 mt-2"></div>
                    <div className="h-0.5 sm:h-1 bg-gray-300 rounded w-full"></div>
                    <div className="h-0.5 sm:h-1 bg-gray-300 rounded w-3/5"></div>
                  </div>
                </div>
              </div>

              {/* PDF Label */}
              <div className="absolute top-1 right-1 bg-white px-1.5 py-0.5 rounded text-xs font-medium text-gray-600 shadow-sm border border-gray-200">
                PDF
              </div>

              {/* Page Title */}
              <div className="px-2 py-1 text-xs text-gray-600 truncate">{thumb.title}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Ask Vettam Chat - Sticky */}
      <div className="sticky bottom-0 bg-white px-3 py-3 shadow-lg z-10 border-t border-gray-200 flex-shrink-0">
        <div className="flex items-center gap-2">
          <Input placeholder="Ask Vettam" className="flex-1 text-xs sm:text-sm h-8 sm:h-9" />
          <Button size="sm" className="p-2 bg-blue-600 hover:bg-blue-700 h-8 sm:h-9 w-8 sm:w-9 flex-shrink-0">
            <Send className="w-3 h-3 sm:w-4 sm:h-4" />
          </Button>
        </div>
      </div>
    </div>
  )
}
