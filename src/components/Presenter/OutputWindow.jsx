import React, { useState, useEffect, useRef, useCallback } from 'react'
import SlideCanvas from '../common/SlideCanvas.jsx'
import { listenForSlides } from '../../utils/outputChannel.js'

export default function OutputWindow() {
  const [layers, setLayers] = useState([])
  const [lowerThird, setLowerThird] = useState(null)
  const lowerThirdTimer = useRef(null)

  const showSlide = useCallback((slide) => {
    const transition = slide.transition || 'fade'

    setLayers(prev => {
      const incoming = { slide, key: Date.now(), state: 'entering', transition }
      const outgoing = prev.length ? [{ ...prev[prev.length - 1], state: 'exiting' }] : []
      return [...outgoing, incoming]
    })

    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        setLayers(prev => prev.map(l => l.state === 'entering' ? { ...l, state: 'in' } : l))
      })
    })

    setTimeout(() => {
      setLayers(prev => prev.filter(l => l.state !== 'exiting'))
    }, 450)
  }, [])

  useEffect(() => {
    document.body.classList.add('output-mode')

    const cleanup = listenForSlides({
      onSlide: showSlide,
      onClear: () => { setLayers([]); setLowerThird(null) },
      onLowerThird: (data) => {
        setLowerThird(data)
        if (lowerThirdTimer.current) clearTimeout(lowerThirdTimer.current)
        if (data.duration) {
          lowerThirdTimer.current = setTimeout(() => setLowerThird(null), data.duration * 1000)
        }
      },
    })

    return cleanup
  }, [showSlide])

  const hasContent = layers.length > 0

  return (
    <div className="w-screen h-screen bg-black overflow-hidden relative">
      {/* Waiting state — shown before first slide */}
      {!hasContent && (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-4">
          <div className="w-3 h-3 rounded-full bg-white/20 animate-pulse" />
          <p className="text-white/20 text-sm font-medium tracking-widest uppercase">
            Waiting for slide
          </p>
        </div>
      )}

      {layers.map(({ slide, key, state, transition }) => (
        <div key={key} className="absolute inset-0" style={layerStyle(state, transition)}>
          <SlideCanvas slide={slide} scale={1} />
        </div>
      ))}

      {lowerThird && (
        <div className="absolute bottom-0 left-0 right-0 p-8"
          style={{ animation: 'slideUpIn 0.4s ease forwards' }}>
          <div className="bg-black/80 border-l-4 border-orange-500 px-6 py-3 backdrop-blur-sm">
            {lowerThird.title && <p className="text-white font-bold text-2xl">{lowerThird.title}</p>}
            {lowerThird.subtitle && <p className="text-gray-300 text-lg">{lowerThird.subtitle}</p>}
          </div>
        </div>
      )}

      <style>{`
        @keyframes slideUpIn {
          from { transform: translateY(100%); opacity: 0; }
          to   { transform: translateY(0);    opacity: 1; }
        }
      `}</style>
    </div>
  )
}

function layerStyle(state, transition) {
  const DURATION = '400ms'
  const base = { transition: `opacity ${DURATION} ease, transform ${DURATION} ease` }

  if (transition === 'fade') {
    if (state === 'entering') return { ...base, opacity: 0 }
    if (state === 'in')       return { ...base, opacity: 1 }
    if (state === 'exiting')  return { ...base, opacity: 0 }
  }
  if (transition === 'slide') {
    if (state === 'entering') return { ...base, opacity: 1, transform: 'translateX(100%)' }
    if (state === 'in')       return { ...base, opacity: 1, transform: 'translateX(0)' }
    if (state === 'exiting')  return { ...base, opacity: 1, transform: 'translateX(-100%)' }
  }
  if (state === 'exiting') return { opacity: 0 }
  return { opacity: 1 }
}
