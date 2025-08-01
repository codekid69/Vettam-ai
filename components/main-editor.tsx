"use client"

import { DocumentHeader } from "./document-header"
import { EditorToolbar } from "./editor-toolbar"
import { A4Page } from "./a4-page"
import { EditorFooter } from "./editor-footer"

interface MainEditorProps {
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

export function MainEditor({ activeTab, setActiveTab, pageOptions, setPageOptions }: MainEditorProps) {
  return (
    <div className="flex flex-col h-screen overflow-hidden bg-white rounded-lg shadow-sm">
      {/* Fixed Header */}
      <DocumentHeader />

      {/* Fixed Toolbar */}
      <EditorToolbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        pageOptions={pageOptions}
        setPageOptions={setPageOptions}
      />

      {/* Scrollable Content Area */}
      <div className="flex-1 overflow-y-auto bg-gray-50">
        <div className="py-8">
          <div className="space-y-8 max-w-[794px] mx-auto">
            <A4Page pageNumber={1} />
            <A4Page pageNumber={2} />
            <A4Page pageNumber={3} />
          </div>
        </div>

        {/* Sticky Footer */}
        <div className="sticky bottom-0 z-10 bg-white border-t border-gray-200">
          <EditorFooter />
        </div>
      </div>
    </div>
  )
}
