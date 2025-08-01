"use client"

import { useState } from "react"
import { LeftSidebar } from "./left-sidebar"
import { MainEditor } from "./main-editor"
import { RightSidebar } from "./right-sidebar"
import { ChatInput } from "./chat-input"

export function DocumentEditor() {
  const [activeTab, setActiveTab] = useState<"text" | "page">("text")
  const [pageOptions, setPageOptions] = useState({
    headerFooter: true,
    margin: true,
    rulers: true,
    watermark: false,
    zoom: true,
    fill: false,
    characterCount: true,
  })

  return (
    <div className="flex h-screen bg-gray-50">
      <LeftSidebar />
      <div className="flex-1 flex flex-col">
        <MainEditor
          activeTab={activeTab}
          setActiveTab={setActiveTab}
          pageOptions={pageOptions}
          setPageOptions={setPageOptions}
        />
      </div>
      <RightSidebar />
      <ChatInput />
    </div>
  )
}
