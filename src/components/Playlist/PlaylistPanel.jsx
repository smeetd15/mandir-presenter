import React, { useState } from 'react'
import { Plus, Trash2, Play, ListMusic, GripVertical } from 'lucide-react'
import useStore from '../../store/useStore.js'
import SlideCanvas from '../common/SlideCanvas.jsx'
import { sendSlideToOutput } from '../../utils/outputChannel.js'

export default function PlaylistPanel() {
  const {
    playlists, activePlaylistId, presentations,
    createPlaylist, deletePlaylist, addToPlaylist, removeFromPlaylist,
    setLiveSlide,
  } = useStore()

  const [newName, setNewName] = useState('')
  const activePlaylist = playlists.find(p => p.id === activePlaylistId)

  const handleAddSlides = () => {
    // Add all slides from the active presentation
    const pres = presentations.find(p => p.id === useStore.getState().activePresId)
    if (!pres || !activePlaylistId) return alert('Select a presentation in the Editor tab first')
    pres.slides.forEach(slide => {
      addToPlaylist(activePlaylistId, {
        type: 'slide',
        presId: pres.id,
        slideId: slide.id,
        title: slide.title,
        presName: pres.name,
      })
    })
  }

  const sendLive = (item) => {
    const pres = presentations.find(p => p.id === item.presId)
    const slide = pres?.slides.find(s => s.id === item.slideId)
    if (slide) {
      setLiveSlide(slide)
      sendSlideToOutput(slide)
    }
  }

  return (
    <div className="flex flex-1 overflow-hidden">
      {/* Playlist list — left column */}
      <div className="w-52 border-r border-surface-700 flex flex-col overflow-hidden flex-shrink-0">
        <div className="px-3 py-2 border-b border-surface-700 flex items-center justify-between">
          <span className="text-xs font-semibold text-surface-400 uppercase tracking-wider">Playlists</span>
        </div>
        <div className="flex gap-1 p-2">
          <input
            value={newName}
            onChange={e => setNewName(e.target.value)}
            placeholder="Playlist name..."
            onKeyDown={e => { if (e.key === 'Enter' && newName.trim()) { createPlaylist(newName.trim()); setNewName('') } }}
            className="flex-1 bg-surface-700 text-white text-xs rounded px-2 py-1 outline-none min-w-0"
          />
          <button onClick={() => { if (newName.trim()) { createPlaylist(newName.trim()); setNewName('') } }}
            className="bg-accent hover:bg-accent-dark text-white rounded p-1">
            <Plus size={12} />
          </button>
        </div>
        <div className="flex-1 overflow-y-auto scrollbar-thin">
          {playlists.map(pl => (
            <div key={pl.id}
              onClick={() => useStore.setState({ activePlaylistId: pl.id })}
              className={`group flex items-center justify-between px-3 py-2 cursor-pointer transition-colors
                ${activePlaylistId === pl.id ? 'bg-surface-600' : 'hover:bg-surface-700'}`}>
              <div className="flex items-center gap-2 min-w-0">
                <ListMusic size={12} className="text-accent flex-shrink-0" />
                <span className="text-xs text-white truncate">{pl.name}</span>
              </div>
              <button onClick={e => { e.stopPropagation(); deletePlaylist(pl.id) }}
                className="hidden group-hover:block text-red-400 hover:text-red-300 p-0.5">
                <Trash2 size={10} />
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Playlist items — right column */}
      <div className="flex-1 flex flex-col overflow-hidden">
        <div className="flex items-center justify-between px-4 py-2 border-b border-surface-700 flex-shrink-0">
          <span className="text-sm font-semibold">
            {activePlaylist ? activePlaylist.name : 'Select a playlist'}
          </span>
          {activePlaylist && (
            <button onClick={handleAddSlides}
              className="flex items-center gap-1.5 bg-accent hover:bg-accent-dark text-white text-xs px-3 py-1.5 rounded-lg">
              <Plus size={12} /> Add Current Presentation
            </button>
          )}
        </div>

        <div className="flex-1 overflow-y-auto scrollbar-thin p-4">
          {!activePlaylist ? (
            <div className="flex items-center justify-center h-full text-surface-500 text-sm">
              Create or select a playlist
            </div>
          ) : activePlaylist.items.length === 0 ? (
            <div className="flex items-center justify-center h-full text-surface-500 text-sm">
              No items — add slides from a presentation
            </div>
          ) : (
            <div className="flex flex-col gap-2">
              {activePlaylist.items.map((item, idx) => {
                const pres = presentations.find(p => p.id === item.presId)
                const slide = pres?.slides.find(s => s.id === item.slideId)
                return (
                  <div key={item.pid}
                    className="group flex items-center gap-3 p-2 rounded-lg border border-surface-600 hover:border-surface-400 bg-surface-800 cursor-pointer transition-colors"
                    onDoubleClick={() => sendLive(item)}
                    title="Double-click to send live"
                  >
                    <span className="text-surface-500 text-xs w-5 text-center">{idx + 1}</span>
                    {/* Thumbnail */}
                    <div className="w-20 flex-shrink-0 rounded overflow-hidden border border-surface-600"
                      style={{ paddingBottom: '11.25%', height: 45, position: 'relative' }}>
                      <div className="absolute inset-0 w-full h-full">
                        {slide && <SlideCanvas slide={slide} scale={0.15} />}
                      </div>
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs text-white truncate">{item.title}</p>
                      <p className="text-[10px] text-surface-500 truncate">{item.presName}</p>
                    </div>
                    <div className="flex gap-1 opacity-0 group-hover:opacity-100">
                      <button onClick={() => sendLive(item)}
                        className="bg-accent/80 rounded p-1 text-white hover:bg-accent">
                        <Play size={10} />
                      </button>
                      <button onClick={() => removeFromPlaylist(activePlaylistId, item.pid)}
                        className="bg-surface-600 rounded p-1 text-red-400 hover:text-red-300">
                        <Trash2 size={10} />
                      </button>
                    </div>
                  </div>
                )
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
