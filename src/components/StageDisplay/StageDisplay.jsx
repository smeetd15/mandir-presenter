import React, { useState, useEffect } from 'react'
import SlideCanvas from '../common/SlideCanvas.jsx'
import { listenForSlideStage } from '../../utils/outputChannel.js'

export default function StageDisplay() {
  const [slide, setSlide] = useState(null)
  const [clock, setClock] = useState(new Date())

  useEffect(() => {
    document.body.style.background = '#111'

    const cleanup = listenForSlideStage({ onSlide: setSlide })
    return cleanup
  }, [])

  useEffect(() => {
    const clockInterval = setInterval(() => setClock(new Date()), 1000)
    return () => clearInterval(clockInterval)
  }, [])

  const timeStr = clock.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })

  return (
    <div className="w-screen h-screen bg-[#111] flex flex-col overflow-hidden text-white">
      <div className="flex justify-between items-center px-6 py-3 bg-black/50 border-b border-surface-700">
        <span className="text-surface-400 text-sm font-medium">Stage Display</span>
        <span className="font-mono text-2xl font-bold text-white">{timeStr}</span>
      </div>

      <div className="flex flex-1 overflow-hidden p-4 gap-4">
        <div className="flex-1 flex flex-col gap-2">
          <p className="text-xs text-surface-500 uppercase tracking-wider">Current Slide</p>
          <div className="flex-1 rounded-xl overflow-hidden border-2 border-surface-600 bg-black">
            <SlideCanvas slide={slide} scale={0.6} className="w-full h-full" />
          </div>
        </div>

        <div className="w-72 flex flex-col gap-2">
          <p className="text-xs text-surface-500 uppercase tracking-wider">Speaker Notes</p>
          <div className="flex-1 bg-surface-800 rounded-xl p-4 border border-surface-600 overflow-y-auto">
            {slide?.notes ? (
              <p className="text-white text-base leading-relaxed whitespace-pre-wrap">{slide.notes}</p>
            ) : (
              <p className="text-surface-500 text-sm italic">No notes for this slide</p>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
