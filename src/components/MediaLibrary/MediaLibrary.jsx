import React, { useState } from 'react' // useState kept for filter
import { Upload, Trash2, Image, Film, FileText } from 'lucide-react'
import useStore from '../../store/useStore.js'
import { pickImageFile, pickVideoFile } from '../../utils/filePicker.js'

// Simple in-memory media library (images/videos added during the session)
// In a production app this would persist to SQLite
export default function MediaLibrary() {
  const [filter, setFilter] = useState('all')
  const { activePresId, addSlide, mediaItems, addMediaItem, removeMediaItem } = useStore()

  const addImage = async () => {
    const result = await pickImageFile()
    if (result) addMediaItem({ id: Date.now(), type: 'image', src: result.dataUrl, name: result.name })
  }

  const addVideo = async () => {
    const result = await pickVideoFile()
    if (result) addMediaItem({ id: Date.now(), type: 'video', src: result.dataUrl, name: result.name })
  }

  const remove = (id) => removeMediaItem(id)

  const insertAsSlide = (item) => {
    if (!activePresId) return alert('Select a presentation first')
    addSlide(activePresId, {
      title: item.name,
      bgType: item.type,
      bgImage: item.type === 'image' ? item.src : null,
      bgVideo: item.type === 'video' ? item.src : null,
      bgOpacity: 1,
      text: '',
    })
  }

  const filtered = filter === 'all' ? mediaItems : mediaItems.filter(i => i.type === filter)

  return (
    <div className="flex flex-col flex-1 overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-surface-700 flex-shrink-0">
        <span className="text-sm font-semibold">Media Library</span>
        <div className="flex gap-2">
          <button onClick={addImage}
            className="flex items-center gap-1.5 bg-surface-600 hover:bg-surface-500 text-white text-xs px-3 py-1.5 rounded-lg transition-colors">
            <Image size={13} /> Add Image
          </button>
          <button onClick={addVideo}
            className="flex items-center gap-1.5 bg-surface-600 hover:bg-surface-500 text-white text-xs px-3 py-1.5 rounded-lg transition-colors">
            <Film size={13} /> Add Video
          </button>
        </div>
      </div>

      {/* Filter tabs */}
      <div className="flex gap-1 px-4 pt-3 pb-2 flex-shrink-0">
        {['all', 'image', 'video'].map(f => (
          <button key={f}
            onClick={() => setFilter(f)}
            className={`px-3 py-1 rounded-full text-xs capitalize transition-colors
              ${filter === f ? 'bg-accent text-white' : 'bg-surface-700 text-surface-400 hover:text-white'}`}>
            {f}
          </button>
        ))}
      </div>

      {/* Grid */}
      <div className="flex-1 overflow-y-auto scrollbar-thin p-4">
        {filtered.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full gap-3 text-surface-500">
            <Upload size={32} className="opacity-50" />
            <p className="text-sm">No media yet — add images or videos</p>
          </div>
        ) : (
          <div className="grid grid-cols-3 gap-3">
            {filtered.map(item => (
              <div key={item.id}
                className="group relative rounded-lg overflow-hidden border border-surface-600 hover:border-accent transition-colors cursor-pointer bg-surface-800"
                onDoubleClick={() => insertAsSlide(item)}
                title="Double-click to insert as slide"
              >
                {item.type === 'image' ? (
                  <img src={item.src} alt={item.name} className="w-full h-28 object-cover" />
                ) : (
                  <div className="w-full h-28 flex items-center justify-center bg-surface-700">
                    <Film size={24} className="text-surface-400" />
                  </div>
                )}
                <div className="px-2 py-1.5">
                  <p className="text-[10px] text-surface-300 truncate">{item.name}</p>
                </div>
                <button
                  onClick={() => remove(item.id)}
                  className="absolute top-1 right-1 hidden group-hover:flex bg-black/60 rounded p-1 text-red-400 hover:text-red-300"
                ><Trash2 size={11} /></button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
