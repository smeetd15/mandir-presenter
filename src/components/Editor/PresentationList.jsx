import React, { useState } from 'react'
import { Plus, Trash2, Download, Upload, Edit2, Check, X } from 'lucide-react'
import useStore from '../../store/useStore.js'

export default function PresentationList() {
  const {
    presentations, activePresId,
    setActivePresentation, createPresentation, deletePresentation,
    renamePresentation, importPresentation,
  } = useStore()

  const [editingId, setEditingId] = useState(null)
  const [editName, setEditName] = useState('')

  const startRename = (pres) => {
    setEditingId(pres.id)
    setEditName(pres.name)
  }

  const commitRename = () => {
    if (editName.trim()) renamePresentation(editingId, editName.trim())
    setEditingId(null)
  }

  const handleExport = async (pres) => {
    await window.electronAPI?.exportPresentation(pres)
  }

  const handleImport = async () => {
    const data = await window.electronAPI?.importPresentation()
    if (data) importPresentation(data)
  }

  return (
    <div className="flex flex-col h-full">
      <div className="flex items-center justify-between px-3 py-2 border-b border-surface-700">
        <span className="text-xs font-semibold text-surface-400 uppercase tracking-wider">Presentations</span>
        <div className="flex gap-1">
          <button onClick={handleImport} title="Import" className="p-1 rounded hover:bg-surface-600 text-surface-400 hover:text-white">
            <Upload size={13} />
          </button>
          <button onClick={() => createPresentation()} title="New" className="p-1 rounded hover:bg-surface-600 text-accent hover:text-accent-dark">
            <Plus size={13} />
          </button>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto scrollbar-thin py-1">
        {presentations.map(pres => (
          <div
            key={pres.id}
            onClick={() => setActivePresentation(pres.id)}
            className={`group flex items-center px-3 py-2 cursor-pointer transition-colors
              ${activePresId === pres.id ? 'bg-surface-600' : 'hover:bg-surface-700'}`}
          >
            {editingId === pres.id ? (
              <div className="flex-1 flex items-center gap-1" onClick={e => e.stopPropagation()}>
                <input
                  autoFocus
                  value={editName}
                  onChange={e => setEditName(e.target.value)}
                  onKeyDown={e => e.key === 'Enter' ? commitRename() : e.key === 'Escape' && setEditingId(null)}
                  className="flex-1 bg-surface-500 text-white text-xs rounded px-1 py-0.5 outline-none min-w-0"
                />
                <button onClick={commitRename} className="text-green-400 hover:text-green-300"><Check size={12} /></button>
                <button onClick={() => setEditingId(null)} className="text-surface-400 hover:text-white"><X size={12} /></button>
              </div>
            ) : (
              <>
                <span className="flex-1 text-xs text-white truncate">{pres.name}</span>
                <div className="hidden group-hover:flex gap-0.5">
                  <button onClick={e => { e.stopPropagation(); startRename(pres) }} className="p-0.5 rounded hover:bg-surface-500 text-surface-400 hover:text-white">
                    <Edit2 size={11} />
                  </button>
                  <button onClick={e => { e.stopPropagation(); handleExport(pres) }} className="p-0.5 rounded hover:bg-surface-500 text-surface-400 hover:text-white">
                    <Download size={11} />
                  </button>
                  <button onClick={e => { e.stopPropagation(); deletePresentation(pres.id) }} className="p-0.5 rounded hover:bg-surface-500 text-red-400 hover:text-red-300">
                    <Trash2 size={11} />
                  </button>
                </div>
              </>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}
