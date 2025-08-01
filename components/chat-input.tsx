"use client"

import { Send } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

export function ChatInput() {
  return (
    <div className="absolute bottom-6 right-6 w-80 z-30">
      <div className="bg-white rounded-lg shadow-lg border border-gray-200 p-3">
        <div className="flex items-center gap-2">
          <Input placeholder="Ask Vettam" className="flex-1 border-0 focus-visible:ring-0 text-sm bg-transparent" />
          <Button size="sm" className="p-2 bg-blue-600 hover:bg-blue-700">
            <Send className="w-4 h-4" />
          </Button>
        </div>
      </div>
    </div>
  )
}
