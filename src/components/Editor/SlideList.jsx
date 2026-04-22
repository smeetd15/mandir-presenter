import React from 'react'
import { Plus, Copy, Trash2 } from 'lucide-react'
import useStore from '../../store/useStore.js'
import SlideCanvas from '../common/SlideCanvas.jsx'
import { sendSlideToOutput } from '../../utils/outputChannel.js'

export default function SlideList({ pres }) {
  const { activeSlideId, setActiveSlide, addSlide, duplicateSlide, deleteSlide, setLiveSlide } = useStore()

  if (!pres) return (
    <div className="flex h-full items-center justify-center text-surface-500 text-xs p-4 text-center">
      Select a presentation
    </div>
  )

  const handleSendLive = (slide, e) => {
    e.stopPropagation()
    setLiveSlide(slide)
    sendSlideToOutput(slide)
  }

  return (
    <div className="flex flex-col h-full">
      <div className="flex items-center justify-between px-3 py-2 border-b border-surface-700">
        <span className="text-xs font-semibold text-surface-400 uppercase tracking-wider">
          Slides ({pres.slides.length})
        </span>
        <button
          onClick={() => addSlide(pres.id)}
          className="p-1 rounded hover:bg-surface-600 text-accent"
          title="Add slide"
        >
          <Plus size={13} />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto scrollbar-thin p-2 flex flex-col gap-2">
        {pres.slides.map((slide, idx) => (
          <div
            key={slide.id}
            onClick={() => setActiveSlide(slide.id)}
            onDoubleClick={(e) => handleSendLive(slide, e)}
            title="Double-click to send live"
            className={`group relative rounded overflow-hidden cursor-pointer border-2 transition-all
              ${activeSlideId === slide.id
                ? 'border-accent shadow-lg shadow-accent/20'
                : 'border-surface-600 hover:border-surface-400'}`}
          >
            {/* 16:9 thumbnail */}
            <div className="w-full" style={{ paddingBottom: '56.25%', position: 'relative' }}>
              <div className="absolute inset-0">
                <SlideCanvas slide={slide} scale={0.13} />
              </div>
            </div>

            {/* Slide number */}
            <div className="absolute top-1 left-1 bg-black/50 rounded text-[9px] text-white px-1">
              {idx + 1}
            </div>

            {/* Hover actions */}
            <div className="absolute top-1 right-1 hidden group-hover:flex gap-0.5">
              <button
                onClick={e => { e.stopPropagation(); duplicateSlide(pres.id, slide.id) }}
                className="bg-black/60 rounded p-0.5 text-white hover:text-accent"
                title="Duplicate"
              ><Copy size={10} /></button>
              <button
                onClick={e => { e.stopPropagation(); deleteSlide(pres.id, slide.id) }}
                className="bg-black/60 rounded p-0.5 text-white hover:text-red-400"
                title="Delete"
              ><Trash2 size={10} /></button>
            </div>

            {/* Slide title */}
            <div className="bg-surface-800 px-1.5 py-0.5">
              <p className="text-[10px] text-surface-300 truncate">{slide.title || `Slide ${idx + 1}`}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
