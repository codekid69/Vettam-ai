"use client"

import {
  Globe,
  Search,
  Languages,
  PenTool,
  Edit3,
  Bookmark,
  MessageCircle,
  ChevronDown,
  MoreHorizontal,
  Settings,
  HelpCircle,
  X,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"

const navigationItems = [
  { icon: Globe, label: "Workspace", active: false },
  { icon: Search, label: "Research", active: false },
  { icon: Languages, label: "Translate", active: false },
  { icon: PenTool, label: "Write", active: false },
]

const toolItems = [
  { icon: Edit3, label: "Editor", active: true },
  { icon: Bookmark, label: "Bookmarks", active: false },
]

const chatHistory = [
  "Lorem ipsum dolor sit amet consectetur adipiscing elit.",
  "Sed do eiusmod tempor incididunt ut labore et dolore.",
  "Ut enim ad minim veniam quis nostrud exercitation.",
  "Duis aute irure dolor in reprehenderit in voluptate.",
  "Excepteur sint occaecat cupidatat non proident sunt.",
  "Sed ut perspiciatis unde omnis iste natus error sit.",
  "At vero eos et accusamus et iusto odio dignissimos.",
  "Et harum quidem rerum facilis est et expedita distinctio.",
  "Nam libero tempore cum soluta nobis est eligendi optio.",
  "Temporibus autem quibusdam et aut officiis debitis.",
  "Et harum quidem rerum facilis est et expedita distinctio.",
  "Nam libero tempore cum soluta nobis est eligendi optio.",
]

interface LeftSidebarProps {
  onClose?: () => void
}

export function LeftSidebar({ onClose }: LeftSidebarProps) {
  return (
    <div className="w-64 sm:w-72 lg:w-64 h-screen bg-gradient-to-b from-purple-800 to-purple-900 text-white flex flex-col">
      {/* Fixed Header */}
      <div className="px-4 py-4 border-b border-purple-700/50 flex-shrink-0">
        <div className="flex items-center gap-2 mb-4">
         <img src="/vettam-logo.png" alt="Vettam Logo" className="h-8 w-auto" />

          <span className="font-semibold text-lg">Vettam.AI</span>
          <div className="ml-auto flex items-center gap-2">
            <div className="w-4 h-4 border border-white/30 rounded"></div>
            {onClose && (
              <button onClick={onClose} className="lg:hidden p-1 hover:bg-purple-700/50 rounded">
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
        <Button className="w-full bg-orange-500 hover:bg-orange-600 text-white rounded-lg font-medium">New Chat</Button>
      </div>

      {/* Scrollable Content */}
      <div className="flex-1 overflow-y-auto scrollbar-thin scrollbar-track-purple-800/20 scrollbar-thumb-purple-600/50 hover:scrollbar-thumb-purple-500/70">
        <div className="px-4 py-4 space-y-6">
          {/* Features Section */}
          <div>
            <div className="text-xs text-purple-200 mb-3 font-medium">Features</div>
            <nav className="space-y-1">
              {navigationItems.map((item) => (
                <button
                  key={item.label}
                  className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-left transition-colors ${
                    item.active ? "bg-white text-purple-800" : "text-purple-100 hover:bg-purple-700/50"
                  }`}
                >
                  <item.icon className="w-4 h-4 flex-shrink-0" />
                  <span className="text-sm truncate">{item.label}</span>
                </button>
              ))}
            </nav>
          </div>

          {/* Tools Section */}
          <div>
            <div className="text-xs text-purple-200 mb-3 font-medium">Tools</div>
            <nav className="space-y-1">
              {toolItems.map((item) => (
                <button
                  key={item.label}
                  className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-left transition-colors ${
                    item.active ? "bg-white text-purple-800" : "text-purple-100 hover:bg-purple-700/50"
                  }`}
                >
                  <item.icon className="w-4 h-4 flex-shrink-0" />
                  <span className="text-sm truncate">{item.label}</span>
                </button>
              ))}
            </nav>
          </div>

          {/* Chat History */}
          <div>
            <button className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-left text-purple-100 hover:bg-purple-700/50 mb-3">
              <MessageCircle className="w-4 h-4 flex-shrink-0" />
              <span className="text-sm truncate">Chat History</span>
            </button>
          </div>

          {/* Today Section */}
          <div>
            <div className="flex items-center justify-between mb-3">
              <div className="text-xs text-purple-200 font-medium">Today</div>
              <ChevronDown className="w-4 h-4 text-purple-200 flex-shrink-0" />
            </div>
            <div className="space-y-2">
              {chatHistory.map((item, index) => (
                <div key={index} className="flex items-center justify-between group">
                  <div className="text-xs text-purple-200 truncate flex-1 pr-2">{item}</div>
                  <button className="opacity-0 group-hover:opacity-100 p-1 flex-shrink-0">
                    <MoreHorizontal className="w-3 h-3 text-purple-200" />
                  </button>
                </div>
              ))}
            </div>
            <button className="text-xs text-purple-200 mt-4 hover:text-white">View more</button>
          </div>
        </div>
      </div>

      {/* Sticky Bottom Avatar Section */}
      <div className="sticky bottom-0 bg-purple-900 px-4 py-3 border-t border-purple-700/50 flex-shrink-0">
        <div className="flex items-center gap-3 mb-3">
          <div className="flex -space-x-2">
            <Avatar className="w-6 h-6 border-2 border-purple-800">
              <AvatarFallback className="bg-orange-500 text-xs text-white">A</AvatarFallback>
            </Avatar>
            <Avatar className="w-6 h-6 border-2 border-purple-800">
              <AvatarFallback className="bg-blue-500 text-xs text-white">B</AvatarFallback>
            </Avatar>
            <Avatar className="w-6 h-6 border-2 border-purple-800">
              <AvatarFallback className="bg-green-500 text-xs text-white">C</AvatarFallback>
            </Avatar>
            <div className="w-6 h-6 bg-red-500 rounded-full border-2 border-purple-800 flex items-center justify-center">
              <span className="text-xs text-white font-medium">1+</span>
            </div>
          </div>
        </div>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 min-w-0">
            <Avatar className="w-8 h-8 flex-shrink-0">
              <AvatarFallback className="bg-purple-600 text-white">MS</AvatarFallback>
            </Avatar>
            <span className="text-sm font-medium truncate">Michael Smith</span>
          </div>
          <div className="flex items-center gap-1 flex-shrink-0">
            <button className="p-1 hover:bg-purple-700/50 rounded">
              <Settings className="w-4 h-4 text-purple-200" />
            </button>
            <button className="p-1 hover:bg-purple-700/50 rounded">
              <HelpCircle className="w-4 h-4 text-purple-200" />
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
