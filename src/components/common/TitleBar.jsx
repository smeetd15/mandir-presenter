import React from 'react'
import { Monitor } from 'lucide-react'

export default function TitleBar() {
  return (
    <div className="drag h-10 flex items-center px-4 bg-surface-800 border-b border-surface-700 flex-shrink-0">
      <div className="no-drag flex items-center gap-2">
        <Monitor size={16} className="text-accent" />
        <span className="text-sm font-semibold text-white tracking-wide">Mandir Presenter</span>
      </div>
    </div>
  )
}
