"use client"

import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

export function EditorFooter() {
  return (
    <div className="flex items-center justify-between px-6 py-2 bg-white text-sm text-gray-600">
      <div className="text-gray-500">900 characters</div>
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2">
          <span>Page</span>
          <Select defaultValue="1">
            <SelectTrigger className="w-16 h-7">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="1">1</SelectItem>
              <SelectItem value="2">2</SelectItem>
              <SelectItem value="3">3</SelectItem>
            </SelectContent>
          </Select>
          <span>of 152</span>
        </div>
      </div>
    </div>
  )
}
