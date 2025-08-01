"use client"

import {
  Bold,
  Italic,
  Underline,
  Strikethrough,
  Subscript,
  Superscript,
  AlignLeft,
  AlignCenter,
  AlignRight,
  AlignJustify,
  List,
  ListOrdered,
  Link,
  Palette,
  Eye,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Separator } from "@/components/ui/separator"

interface EditorToolbarProps {
  activeTab: "text" | "page"
  setActiveTab: (tab: "text" | "page") => void
  pageOptions: {
    headerFooter: boolean
    margin: boolean
    rulers: boolean
    watermark: boolean
    zoom: boolean
    fill: boolean
    characterCount: boolean
  }
  setPageOptions: (options: any) => void
}

export function EditorToolbar({ activeTab, setActiveTab, pageOptions, setPageOptions }: EditorToolbarProps) {
  const toggleOption = (option: keyof typeof pageOptions) => {
    setPageOptions({ ...pageOptions, [option]: !pageOptions[option] })
  }

  return (
    <div className="bg-white shadow-md border-b border-gray-200 flex-shrink-0">
      {/* Tabs */}
      <div className="flex px-6">
        <button
          onClick={() => setActiveTab("text")}
          className={`px-6 py-3 text-sm font-medium border-b-2 transition-colors ${
            activeTab === "text"
              ? "border-blue-500 text-blue-600 bg-blue-50"
              : "border-transparent text-gray-500 hover:text-gray-700"
          }`}
        >
          Text
        </button>
        <button
          onClick={() => setActiveTab("page")}
          className={`px-6 py-3 text-sm font-medium border-b-2 transition-colors ${
            activeTab === "page"
              ? "border-blue-500 text-blue-600 bg-blue-50"
              : "border-transparent text-gray-500 hover:text-gray-700"
          }`}
        >
          Page
        </button>
      </div>

      {/* Toolbar Content */}
      <div className="px-6 py-3">
        {activeTab === "text" ? (
          <div className="flex items-center gap-4 flex-wrap">
            {/* Font Controls */}
            <div className="flex items-center gap-2">
              <Select defaultValue="avenir">
                <SelectTrigger className="w-32">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="avenir">Avenir Next</SelectItem>
                  <SelectItem value="arial">Arial</SelectItem>
                  <SelectItem value="times">Times New Roman</SelectItem>
                </SelectContent>
              </Select>
              <Select defaultValue="12">
                <SelectTrigger className="w-16">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="10">10</SelectItem>
                  <SelectItem value="11">11</SelectItem>
                  <SelectItem value="12">12</SelectItem>
                  <SelectItem value="14">14</SelectItem>
                  <SelectItem value="16">16</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <Separator orientation="vertical" className="h-6" />

            {/* Formatting Controls */}
            <div className="flex items-center gap-1">
              <Button variant="ghost" size="sm" className="p-2">
                <Bold className="w-4 h-4" />
              </Button>
              <Button variant="ghost" size="sm" className="p-2">
                <Italic className="w-4 h-4" />
              </Button>
              <Button variant="ghost" size="sm" className="p-2">
                <Underline className="w-4 h-4" />
              </Button>
              <Button variant="ghost" size="sm" className="p-2">
                <Strikethrough className="w-4 h-4" />
              </Button>
              <Button variant="ghost" size="sm" className="p-2">
                <Subscript className="w-4 h-4" />
              </Button>
              <Button variant="ghost" size="sm" className="p-2">
                <Superscript className="w-4 h-4" />
              </Button>
              <Button variant="ghost" size="sm" className="p-2">
                <Link className="w-4 h-4" />
              </Button>
              <Button variant="ghost" size="sm" className="p-2">
                <Palette className="w-4 h-4" />
              </Button>
            </div>

            <Separator orientation="vertical" className="h-6" />

            {/* Alignment Controls */}
            <div className="flex items-center gap-1">
              <Button variant="ghost" size="sm" className="p-2">
                <AlignLeft className="w-4 h-4" />
              </Button>
              <Button variant="ghost" size="sm" className="p-2">
                <AlignCenter className="w-4 h-4" />
              </Button>
              <Button variant="ghost" size="sm" className="p-2">
                <AlignRight className="w-4 h-4" />
              </Button>
              <Button variant="ghost" size="sm" className="p-2">
                <AlignJustify className="w-4 h-4" />
              </Button>
            </div>

            <Separator orientation="vertical" className="h-6" />

            {/* List Controls */}
            <div className="flex items-center gap-1">
              <Button variant="ghost" size="sm" className="p-2">
                <List className="w-4 h-4" />
              </Button>
              <Button variant="ghost" size="sm" className="p-2">
                <ListOrdered className="w-4 h-4" />
              </Button>
            </div>
          </div>
        ) : (
          <div className="flex items-center gap-2 flex-wrap">
            {/* Page Options */}
            <button
              onClick={() => toggleOption("headerFooter")}
              className={`flex items-center gap-2 px-3 py-1.5 rounded-full text-sm transition-colors ${
                pageOptions.headerFooter ? "bg-blue-100 text-blue-700" : "text-gray-600 hover:bg-gray-100"
              }`}
            >
              Header & Footer
              {pageOptions.headerFooter && <Eye className="w-4 h-4" />}
            </button>
            <button
              onClick={() => toggleOption("margin")}
              className={`flex items-center gap-2 px-3 py-1.5 rounded-full text-sm transition-colors ${
                pageOptions.margin ? "bg-blue-100 text-blue-700" : "text-gray-600 hover:bg-gray-100"
              }`}
            >
              Margin
              {pageOptions.margin && <Eye className="w-4 h-4" />}
            </button>
            <button
              onClick={() => toggleOption("rulers")}
              className={`flex items-center gap-2 px-3 py-1.5 rounded-full text-sm transition-colors ${
                pageOptions.rulers ? "bg-blue-100 text-blue-700" : "text-gray-600 hover:bg-gray-100"
              }`}
            >
              Rulers
              {pageOptions.rulers && <Eye className="w-4 h-4" />}
            </button>
            <button
              onClick={() => toggleOption("watermark")}
              className={`flex items-center gap-2 px-3 py-1.5 rounded-full text-sm transition-colors ${
                pageOptions.watermark ? "bg-blue-100 text-blue-700" : "text-gray-600 hover:bg-gray-100"
              }`}
            >
              Watermark
            </button>
            <button
              onClick={() => toggleOption("zoom")}
              className={`flex items-center gap-2 px-3 py-1.5 rounded-full text-sm transition-colors ${
                pageOptions.zoom ? "bg-blue-100 text-blue-700" : "text-gray-600 hover:bg-gray-100"
              }`}
            >
              Zoom
            </button>
            <Select defaultValue="fill">
              <SelectTrigger className="w-20">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="fill">Fill</SelectItem>
                <SelectItem value="fit">Fit</SelectItem>
                <SelectItem value="width">Width</SelectItem>
              </SelectContent>
            </Select>
            <button
              onClick={() => toggleOption("characterCount")}
              className={`flex items-center gap-2 px-3 py-1.5 rounded-full text-sm transition-colors ${
                pageOptions.characterCount ? "bg-blue-100 text-blue-700" : "text-gray-600 hover:bg-gray-100"
              }`}
            >
              Character count
              {pageOptions.characterCount && <Eye className="w-4 h-4" />}
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
