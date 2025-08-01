"use client"

import { useState } from "react"
import { LeftSidebar } from "./left-sidebar"
import { CenterEditor } from "./center-editor"
import { RightSidebar } from "./right-sidebar"

export function LegalDocumentEditor() {
  const [activeTab, setActiveTab] = useState<"text" | "page">("text")
  const [leftSidebarOpen, setLeftSidebarOpen] = useState(false)
  const [rightSidebarOpen, setRightSidebarOpen] = useState(false)

  return (
    <div className="flex h-screen w-screen overflow-hidden bg-gray-100">
      {/* Mobile Overlay */}
      {(leftSidebarOpen || rightSidebarOpen) && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={() => {
            setLeftSidebarOpen(false)
            setRightSidebarOpen(false)
          }}
        />
      )}

      {/* Left Sidebar */}
      <div
        className={`
        ${leftSidebarOpen ? "translate-x-0" : "-translate-x-full"} 
        lg:translate-x-0 fixed lg:relative z-50 lg:z-auto
        transition-transform duration-300 ease-in-out
      `}
      >
        <LeftSidebar onClose={() => setLeftSidebarOpen(false)} />
      </div>

      {/* Center Editor */}
      <div className="flex-1 min-w-0 flex flex-col">
        <CenterEditor
          activeTab={activeTab}
          setActiveTab={setActiveTab}
          onLeftSidebarToggle={() => setLeftSidebarOpen(!leftSidebarOpen)}
          onRightSidebarToggle={() => setRightSidebarOpen(!rightSidebarOpen)}
        />
      </div>

      {/* Right Sidebar */}
      <div
        className={`
        ${rightSidebarOpen ? "translate-x-0" : "translate-x-full"} 
        lg:translate-x-0 fixed lg:relative z-50 lg:z-auto right-0 lg:right-auto
        transition-transform duration-300 ease-in-out
      `}
      >
        <RightSidebar onClose={() => setRightSidebarOpen(false)} />
      </div>
    </div>
  )
}
