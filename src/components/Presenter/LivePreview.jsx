import React from 'react'
import { EyeOff } from 'lucide-react'
import useStore from '../../store/useStore.js'
import SlideCanvas from '../common/SlideCanvas.jsx'

export default function LivePreview({ slide }) {
  const { clearLiveSlide, outputActive } = useStore()

  const handleClear = () => {
    clearLiveSlide()
    window.electronAPI?.clearOutput()
  }

  return (
    <div className="flex flex-col p-3 border-b border-surface-700">
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-2">
          <span className="text-xs font-semibold text-surface-400 uppercase tracking-wider">Output</span>
          {outputActive && (
            <span className="flex items-center gap-1 text-[10px] font-bold text-red-400">
              <span className="w-1.5 h-1.5 bg-red-500 rounded-full animate-pulse" />LIVE
            </span>
          )}
        </div>
        {outputActive && (
          <button
            onClick={handleClear}
            title="Clear output"
            className="flex items-center gap-1 text-xs text-surface-400 hover:text-white px-2 py-0.5 rounded hover:bg-surface-600 transition-colors"
          >
            <EyeOff size={11} /> Clear
          </button>
        )}
      </div>

      {/* 16:9 preview */}
      <div className="w-full rounded overflow-hidden border border-surface-600"
        style={{ paddingBottom: '56.25%', position: 'relative' }}>
        <div className="absolute inset-0">
          <SlideCanvas slide={slide} scale={0.2} />
        </div>
      </div>
    </div>
  )
}
