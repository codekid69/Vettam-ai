"use client"

import {
  Bold,
  Italic,
  Underline,
  Strikethrough,
  AlignLeft,
  AlignCenter,
  AlignRight,
  AlignJustify,
  List,
  ListOrdered,
  Link,
  Palette,
  Info,
  Cloud,
  MoreHorizontal,
  ExternalLink,
  Edit,
  Menu,
  PanelRightOpen,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Separator } from "@/components/ui/separator"
import { A4Page } from "./a4-page"

interface CenterEditorProps {
  activeTab: "text" | "page"
  setActiveTab: (tab: "text" | "page") => void
  onLeftSidebarToggle: () => void
  onRightSidebarToggle: () => void
}

export function CenterEditor({
  activeTab,
  setActiveTab,
  onLeftSidebarToggle,
  onRightSidebarToggle,
}: CenterEditorProps) {
  return (
    <div className="flex flex-col h-screen overflow-hidden bg-white">
      {/* Top Toolbar - Sticky */}
      <div className="sticky top-0 z-10 bg-white shadow-sm border-b border-gray-200">
        {/* Document Header */}
        <div className="flex items-center justify-between px-3 sm:px-6 py-3">
          <div className="flex items-center gap-2 sm:gap-3 min-w-0">
            <Button variant="ghost" size="sm" className="lg:hidden p-2" onClick={onLeftSidebarToggle}>
              <Menu className="w-4 h-4" />
            </Button>
            <h1 className="text-sm sm:text-lg font-medium text-gray-900 truncate">
              Olga Tellis v. Bombay Municipal Corporation (1985).docx
            </h1>
            <Button variant="ghost" size="sm" className="p-1 flex-shrink-0 hidden sm:flex">
              <Info className="w-4 h-4 text-gray-500" />
            </Button>
            <div className="hidden sm:flex items-center gap-2 text-sm text-gray-500 flex-shrink-0">
              <Cloud className="w-4 h-4" />
              <span>Saved</span>
            </div>
          </div>
          <div className="flex items-center gap-1 sm:gap-2 flex-shrink-0">
            <Button variant="ghost" size="sm" className="p-2 hidden sm:flex">
              <ExternalLink className="w-4 h-4" />
            </Button>
            <Button variant="ghost" size="sm" className="p-2 hidden sm:flex">
              <Edit className="w-4 h-4" />
            </Button>
            <Button variant="ghost" size="sm" className="p-2">
              <MoreHorizontal className="w-4 h-4" />
            </Button>
            <Button variant="ghost" size="sm" className="lg:hidden p-2" onClick={onRightSidebarToggle}>
              <PanelRightOpen className="w-4 h-4" />
            </Button>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex px-3 sm:px-6">
          <button
            onClick={() => setActiveTab("text")}
            className={`px-3 sm:px-6 py-3 text-sm font-medium border-b-2 transition-colors ${
              activeTab === "text"
                ? "border-blue-500 text-blue-600 bg-blue-50"
                : "border-transparent text-gray-500 hover:text-gray-700"
            }`}
          >
            Text
          </button>
          <button
            onClick={() => setActiveTab("page")}
            className={`px-3 sm:px-6 py-3 text-sm font-medium border-b-2 transition-colors ${
              activeTab === "page"
                ? "border-blue-500 text-blue-600 bg-blue-50"
                : "border-transparent text-gray-500 hover:text-gray-700"
            }`}
          >
            Page
          </button>
        </div>

        {/* Toolbar Content */}
        <div className="px-3 sm:px-6 py-3 border-b border-gray-200 overflow-x-auto">
          <div className="flex items-center gap-2 sm:gap-4 min-w-max">
            {/* Font Controls */}
            <div className="flex items-center gap-2">
              <Select defaultValue="avenir">
                <SelectTrigger className="w-24 sm:w-32 text-xs sm:text-sm">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="avenir">Avenir Next</SelectItem>
                  <SelectItem value="arial">Arial</SelectItem>
                  <SelectItem value="times">Times New Roman</SelectItem>
                </SelectContent>
              </Select>
              <Select defaultValue="12">
                <SelectTrigger className="w-12 sm:w-16 text-xs sm:text-sm">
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
              <Button variant="ghost" size="sm" className="p-1.5 sm:p-2">
                <Bold className="w-3 h-3 sm:w-4 sm:h-4" />
              </Button>
              <Button variant="ghost" size="sm" className="p-1.5 sm:p-2">
                <Italic className="w-3 h-3 sm:w-4 sm:h-4" />
              </Button>
              <Button variant="ghost" size="sm" className="p-1.5 sm:p-2">
                <Underline className="w-3 h-3 sm:w-4 sm:h-4" />
              </Button>
              <Button variant="ghost" size="sm" className="p-1.5 sm:p-2 hidden sm:flex">
                <Strikethrough className="w-4 h-4" />
              </Button>
              <Button variant="ghost" size="sm" className="p-1.5 sm:p-2 hidden sm:flex">
                <Link className="w-4 h-4" />
              </Button>
              <Button variant="ghost" size="sm" className="p-1.5 sm:p-2 hidden sm:flex">
                <Palette className="w-4 h-4" />
              </Button>
            </div>

            <Separator orientation="vertical" className="h-6" />

            {/* Alignment Controls */}
            <div className="flex items-center gap-1">
              <Button variant="ghost" size="sm" className="p-1.5 sm:p-2">
                <AlignLeft className="w-3 h-3 sm:w-4 sm:h-4" />
              </Button>
              <Button variant="ghost" size="sm" className="p-1.5 sm:p-2">
                <AlignCenter className="w-3 h-3 sm:w-4 sm:h-4" />
              </Button>
              <Button variant="ghost" size="sm" className="p-1.5 sm:p-2 hidden sm:flex">
                <AlignRight className="w-4 h-4" />
              </Button>
              <Button variant="ghost" size="sm" className="p-1.5 sm:p-2 hidden sm:flex">
                <AlignJustify className="w-4 h-4" />
              </Button>
            </div>

            <Separator orientation="vertical" className="h-6" />

            {/* List Controls */}
            <div className="flex items-center gap-1">
              <Button variant="ghost" size="sm" className="p-1.5 sm:p-2">
                <List className="w-3 h-3 sm:w-4 sm:h-4" />
              </Button>
              <Button variant="ghost" size="sm" className="p-1.5 sm:p-2">
                <ListOrdered className="w-3 h-3 sm:w-4 sm:h-4" />
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Editor Scroll Area */}
      <div className="flex-1 overflow-y-auto bg-gray-50 scrollbar-thin scrollbar-track-gray-100 scrollbar-thumb-gray-300 hover:scrollbar-thumb-gray-400">
        <div className="px-4 sm:px-8 py-6">
          <div className="space-y-6">
            <A4Page pageNumber={1} />
            <A4Page pageNumber={2} />
            <A4Page pageNumber={3} />
            <A4Page pageNumber={4} />
          </div>

          {/* Bottom Bar - Sticky inside scroll */}
          <div className="sticky bottom-0 z-10 bg-white border-t px-4 sm:px-6 py-2 mt-6 shadow-sm">
            <div className="flex justify-between items-center text-xs sm:text-sm text-gray-600">
              <div className="text-gray-500">900 characters</div>
              <div className="flex items-center gap-2 sm:gap-4">
                <div className="flex items-center gap-1 sm:gap-2">
                  <span>Page</span>
                  <Select defaultValue="1">
                    <SelectTrigger className="w-12 sm:w-16 h-6 sm:h-7 text-xs sm:text-sm">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="1">1</SelectItem>
                      <SelectItem value="2">2</SelectItem>
                      <SelectItem value="3">3</SelectItem>
                      <SelectItem value="4">4</SelectItem>
                    </SelectContent>
                  </Select>
                  <span>of 152</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
