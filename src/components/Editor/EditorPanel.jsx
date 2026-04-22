import React, { useState } from 'react'
import useStore from '../../store/useStore.js'
import PresentationList from './PresentationList.jsx'
import SlideList from './SlideList.jsx'
import SlideEditor from './SlideEditor.jsx'
import SlidePreviewLarge from './SlidePreviewLarge.jsx'

export default function EditorPanel() {
  const { activePresId, activeSlideId, presentations } = useStore()
  const activePres = presentations.find(p => p.id === activePresId)
  const activeSlide = activePres?.slides.find(s => s.id === activeSlideId)

  return (
    <div className="flex flex-1 overflow-hidden">
      {/* Presentation list — far left */}
      <div className="w-52 flex-shrink-0 border-r border-surface-700 overflow-hidden">
        <PresentationList />
      </div>

      {/* Slide strip */}
      <div className="w-44 flex-shrink-0 border-r border-surface-700 overflow-hidden">
        <SlideList pres={activePres} />
      </div>

      {/* Main editor area */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {activeSlide ? (
          <>
            <SlidePreviewLarge slide={activeSlide} presId={activePresId} />
            <SlideEditor slide={activeSlide} presId={activePresId} />
          </>
        ) : (
          <div className="flex-1 flex items-center justify-center text-surface-500">
            <p>Select or create a presentation to get started</p>
          </div>
        )}
      </div>
    </div>
  )
}
