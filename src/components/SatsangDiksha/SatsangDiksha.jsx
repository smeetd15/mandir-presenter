import React, { useState, useEffect, useMemo } from 'react'
import { Search, BookOpen, Plus, ChevronDown, ChevronRight } from 'lucide-react'
import useStore from '../../store/useStore.js'

// Load the Satsang Diksha JSON data (bundled with the app)
// In production this would load from a local SQLite database for full-text search
let dikshaData = null

async function loadDiksha() {
  if (dikshaData) return dikshaData
  try {
    const res = await fetch('/data/satsang_diksha.json')
    dikshaData = await res.json()
    return dikshaData
  } catch {
    return { chapters: [] }
  }
}

export default function SatsangDiksha() {
  const [data, setData] = useState(null)
  const [query, setQuery] = useState('')
  const [expandedChapter, setExpandedChapter] = useState(null)
  const { activePresId, addSlide } = useStore()

  useEffect(() => { loadDiksha().then(setData) }, [])

  // Flat search across all chapters/verses
  const results = useMemo(() => {
    if (!data) return []
    const q = query.toLowerCase().trim()
    if (!q) return []
    return data.chapters.flatMap(ch =>
      ch.verses
        .filter(v =>
          v.text.toLowerCase().includes(q) ||
          v.translation?.toLowerCase().includes(q) ||
          v.gujarati?.toLowerCase().includes(q) ||
          v.keywords?.some(k => k.toLowerCase().includes(q))
        )
        .map(v => ({ ...v, chapterTitle: ch.title, chapterNumber: ch.number }))
    )
  }, [query, data])

  const insertSlide = (verse) => {
    if (!activePresId) { alert('Select a presentation in the Editor tab first'); return }
    addSlide(activePresId, {
      title: `${verse.chapterNumber}.${verse.number} — ${verse.chapterTitle}`,
      text: verse.text,
      fontColor: '#ffffff',
      bgColor: '#1a1a2e',
      bgType: 'color',
      fontSize: 48,
      textAlign: 'center',
      textVerticalAlign: 'center',
    })
  }

  return (
    <div className="flex flex-1 overflow-hidden">
      {/* Left: Chapter browser */}
      <div className="w-64 border-r border-surface-700 flex flex-col overflow-hidden flex-shrink-0">
        <div className="px-4 py-3 border-b border-surface-700">
          <div className="flex items-center gap-2 text-sm font-semibold">
            <BookOpen size={14} className="text-accent" />
            Satsang Diksha
          </div>
        </div>
        <div className="flex-1 overflow-y-auto scrollbar-thin py-1">
          {data?.chapters.map(ch => (
            <div key={ch.id}>
              <button
                onClick={() => setExpandedChapter(expandedChapter === ch.id ? null : ch.id)}
                className="w-full flex items-center justify-between px-4 py-2 hover:bg-surface-700 transition-colors text-left"
              >
                <span className="text-xs text-white flex-1 pr-2 leading-snug">
                  <span className="text-surface-400 mr-1">Ch.{ch.number}</span>{ch.title}
                </span>
                {expandedChapter === ch.id ? <ChevronDown size={12} /> : <ChevronRight size={12} />}
              </button>
              {expandedChapter === ch.id && (
                <div className="bg-surface-800">
                  {ch.verses.map(v => (
                    <div key={v.id}
                      className="group flex items-start gap-2 px-4 py-2 hover:bg-surface-700 cursor-pointer border-b border-surface-700/50"
                    >
                      <span className="text-[10px] text-surface-500 mt-0.5 flex-shrink-0">{v.number}</span>
                      <div className="flex-1 min-w-0">
                        <p className="text-xs text-white leading-snug line-clamp-2">{v.text}</p>
                      </div>
                      <button
                        onClick={() => insertSlide({ ...v, chapterTitle: ch.title, chapterNumber: ch.number })}
                        className="opacity-0 group-hover:opacity-100 bg-accent rounded p-0.5 flex-shrink-0 text-white"
                        title="Insert as slide"
                      ><Plus size={10} /></button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Right: Search */}
      <div className="flex-1 flex flex-col overflow-hidden">
        <div className="px-4 py-3 border-b border-surface-700 flex-shrink-0">
          <div className="relative">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-surface-400" />
            <input
              value={query}
              onChange={e => setQuery(e.target.value)}
              placeholder="Search verses, teachings, keywords..."
              className="w-full bg-surface-700 text-white text-sm rounded-lg pl-9 pr-4 py-2.5 outline-none focus:ring-1 focus:ring-accent"
            />
          </div>
        </div>

        <div className="flex-1 overflow-y-auto scrollbar-thin p-4">
          {query && results.length === 0 && (
            <p className="text-surface-500 text-sm text-center mt-8">
              No results for "{query}"
            </p>
          )}

          {!query && (
            <div className="flex flex-col items-center justify-center h-full text-surface-500 gap-2">
              <BookOpen size={32} className="opacity-40" />
              <p className="text-sm">Search or browse chapters on the left</p>
              <p className="text-xs opacity-60">Click + to insert any verse as a slide</p>
            </div>
          )}

          {results.map(v => (
            <div key={v.id}
              className="group p-4 mb-3 rounded-xl border border-surface-600 hover:border-accent/50 bg-surface-800 transition-colors">
              <div className="flex items-start justify-between gap-3">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-[10px] font-mono text-accent bg-accent/10 px-1.5 py-0.5 rounded">
                      {v.chapterNumber}.{v.number}
                    </span>
                    <span className="text-[10px] text-surface-400">{v.chapterTitle}</span>
                  </div>
                  <p className="text-sm text-white leading-relaxed mb-1">{v.text}</p>
                  {v.gujarati && (
                    <p className="text-xs text-surface-400 leading-relaxed">{v.gujarati}</p>
                  )}
                  {v.keywords && (
                    <div className="flex flex-wrap gap-1 mt-2">
                      {v.keywords.map(k => (
                        <span key={k} className="text-[10px] bg-surface-700 text-surface-400 px-1.5 py-0.5 rounded">
                          {k}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
                <button
                  onClick={() => insertSlide(v)}
                  className="flex-shrink-0 flex items-center gap-1.5 bg-accent hover:bg-accent-dark text-white text-xs px-3 py-1.5 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity"
                  title="Insert as slide"
                >
                  <Plus size={12} /> Slide
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
