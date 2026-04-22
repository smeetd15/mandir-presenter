import React, { useEffect, useCallback } from 'react'
import useStore from '../store/useStore.js'
import { sendSlideToOutput, clearOutput } from '../utils/outputChannel.js'
import Sidebar from './common/Sidebar.jsx'
import TitleBar from './common/TitleBar.jsx'
import EditorPanel from './Editor/EditorPanel.jsx'
import MediaLibrary from './MediaLibrary/MediaLibrary.jsx'
import PlaylistPanel from './Playlist/PlaylistPanel.jsx'
import SatsangDiksha from './SatsangDiksha/SatsangDiksha.jsx'
import SettingsPanel from './common/SettingsPanel.jsx'
import OutputControls from './Presenter/OutputControls.jsx'
import LivePreview from './Presenter/LivePreview.jsx'

export default function ControlApp() {
  const { activeTab, liveSlide, setLiveSlide, clearLiveSlide, activePresId, activeSlideId, presentations } = useStore()

  // Keyboard shortcuts for presentation control
  const handleKeyDown = useCallback((e) => {
    // Only when not focused in an input/textarea
    if (['INPUT', 'TEXTAREA'].includes(e.target.tagName)) return

    const pres = presentations.find(p => p.id === activePresId)
    if (!pres) return
    const slides = pres.slides
    const idx = slides.findIndex(s => s.id === activeSlideId)

    if (e.key === 'ArrowRight' || e.key === 'ArrowDown' || e.key === ' ') {
      e.preventDefault()
      const next = slides[idx + 1]
      if (next) {
        useStore.setState({ activeSlideId: next.id })
        setLiveSlide(next)
        sendSlideToOutput(next)
      }
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
      e.preventDefault()
      const prev = slides[idx - 1]
      if (prev) {
        useStore.setState({ activeSlideId: prev.id })
        setLiveSlide(prev)
        sendSlideToOutput(prev)
      }
    } else if (e.key === 'Escape') {
      clearLiveSlide()
      clearOutput()
    }
  }, [activePresId, activeSlideId, presentations, setLiveSlide, clearLiveSlide])

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [handleKeyDown])

  const tabContent = {
    editor: <EditorPanel />,
    media: <MediaLibrary />,
    playlist: <PlaylistPanel />,
    satsang: <SatsangDiksha />,
    settings: <SettingsPanel />,
  }

  return (
    <div className="flex flex-col h-screen w-screen bg-surface-900 overflow-hidden">
      <TitleBar />
      <div className="flex flex-1 overflow-hidden">
        <Sidebar />
        <main className="flex-1 flex overflow-hidden">
          {tabContent[activeTab] || <EditorPanel />}
        </main>
        {/* Right panel: live preview + output controls */}
        <aside className="w-72 flex flex-col border-l border-surface-700 bg-surface-800">
          <LivePreview slide={liveSlide} />
          <OutputControls />
        </aside>
      </div>
    </div>
  )
}
