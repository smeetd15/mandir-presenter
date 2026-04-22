import React from 'react'

export default function NotesTab({ slide, update }) {
  return (
    <div>
      <label className="block text-xs text-surface-400 mb-1">Speaker Notes</label>
      <textarea
        value={slide.notes || ''}
        onChange={e => update({ notes: e.target.value })}
        rows={10}
        placeholder="Add speaker notes here — visible on the stage display..."
        className="w-full bg-surface-700 text-white text-sm rounded-md px-3 py-2 outline-none focus:ring-1 focus:ring-accent resize-none scrollbar-thin"
      />
      <p className="text-xs text-surface-500 mt-2">
        Notes are shown on the Stage Display window but not on the main output.
      </p>
    </div>
  )
}
