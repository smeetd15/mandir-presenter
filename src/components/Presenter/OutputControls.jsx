import React, { useState, useEffect } from 'react'
import { Monitor, MonitorOff, Tv2, Clock, ChevronDown } from 'lucide-react'
import useStore from '../../store/useStore.js'
import { openOutputWindow, closeOutputWindow, openStageWindow } from '../../utils/outputChannel.js'
import LowerThirdControl from '../LowerThird/LowerThirdControl.jsx'
import TimerControl from './TimerControl.jsx'

export default function OutputControls() {
  const [displays, setDisplays] = useState([])
  const [selectedDisplay, setSelectedDisplay] = useState(null)
  const [outputOpen, setOutputOpen] = useState(false)
  const [section, setSection] = useState(null) // 'lower-third' | 'timer' | null

  useEffect(() => {
    window.electronAPI?.getDisplays?.().then(d => {
      setDisplays(d || [])
      if (d?.length) setSelectedDisplay(d[d.length - 1].id)
    })
  }, [])

  const toggleOutput = async () => {
    if (outputOpen) {
      await closeOutputWindow()
      setOutputOpen(false)
    } else {
      await openOutputWindow(selectedDisplay)
      setOutputOpen(true)
    }
  }

  const openStage = () => openStageWindow(selectedDisplay)

  return (
    <div className="flex-1 flex flex-col p-3 gap-3 overflow-y-auto scrollbar-thin">
      <span className="text-xs font-semibold text-surface-400 uppercase tracking-wider">Controls</span>

      {/* Display selector */}
      {displays.length > 1 && (
        <div>
          <label className="block text-xs text-surface-500 mb-1">Output Display</label>
          <select
            value={selectedDisplay || ''}
            onChange={e => setSelectedDisplay(Number(e.target.value))}
            className="w-full bg-surface-700 text-white text-xs rounded-md px-2 py-1.5 outline-none"
          >
            {displays.map((d, i) => (
              <option key={d.id} value={d.id}>
                Display {i + 1} ({d.bounds.width}×{d.bounds.height})
              </option>
            ))}
          </select>
        </div>
      )}

      {/* Output window toggle */}
      <button
        onClick={toggleOutput}
        className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition-colors
          ${outputOpen ? 'bg-red-600 hover:bg-red-700 text-white' : 'bg-surface-600 hover:bg-surface-500 text-white'}`}
      >
        {outputOpen ? <MonitorOff size={14} /> : <Monitor size={14} />}
        {outputOpen ? 'Close Output' : 'Open Output'}
      </button>

      {/* Stage display */}
      <button
        onClick={openStage}
        className="flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium bg-surface-600 hover:bg-surface-500 text-white transition-colors"
      >
        <Tv2 size={14} /> Stage Display
      </button>

      {/* Collapsible lower third */}
      <div className="border border-surface-600 rounded-lg overflow-hidden">
        <button
          onClick={() => setSection(section === 'lower-third' ? null : 'lower-third')}
          className="w-full flex items-center justify-between px-3 py-2 text-xs font-medium text-surface-300 hover:text-white hover:bg-surface-700 transition-colors"
        >
          Lower Third <ChevronDown size={12} className={section === 'lower-third' ? 'rotate-180' : ''} />
        </button>
        {section === 'lower-third' && (
          <div className="border-t border-surface-600 p-2">
            <LowerThirdControl />
          </div>
        )}
      </div>

      {/* Collapsible timer */}
      <div className="border border-surface-600 rounded-lg overflow-hidden">
        <button
          onClick={() => setSection(section === 'timer' ? null : 'timer')}
          className="w-full flex items-center justify-between px-3 py-2 text-xs font-medium text-surface-300 hover:text-white hover:bg-surface-700 transition-colors"
        >
          Timer <ChevronDown size={12} className={section === 'timer' ? 'rotate-180' : ''} />
        </button>
        {section === 'timer' && (
          <div className="border-t border-surface-600 p-2">
            <TimerControl />
          </div>
        )}
      </div>

      {/* Keyboard hints */}
      <div className="mt-auto pt-2 border-t border-surface-700">
        <p className="text-[10px] text-surface-500 font-medium mb-1">Keyboard Shortcuts</p>
        {[
          ['→ / Space', 'Next slide'],
          ['←', 'Prev slide'],
          ['Esc', 'Clear output'],
          ['Double-click', 'Send slide live'],
        ].map(([key, desc]) => (
          <div key={key} className="flex justify-between text-[10px] text-surface-500 py-0.5">
            <kbd className="bg-surface-700 px-1 rounded font-mono">{key}</kbd>
            <span>{desc}</span>
          </div>
        ))}
      </div>
    </div>
  )
}
