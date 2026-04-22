import React, { useState } from 'react'
import useStore from '../../store/useStore.js'
import TextTab from './tabs/TextTab.jsx'
import BackgroundTab from './tabs/BackgroundTab.jsx'
import NotesTab from './tabs/NotesTab.jsx'

const TABS = ['Text', 'Background', 'Notes']

export default function SlideEditor({ slide, presId }) {
  const [tab, setTab] = useState('Text')
  const { updateSlide } = useStore()

  const update = (changes) => updateSlide(presId, slide.id, changes)

  return (
    <div className="flex flex-col flex-1 overflow-hidden bg-surface-800">
      {/* Tab bar */}
      <div className="flex border-b border-surface-700 px-4 gap-1 pt-2 flex-shrink-0">
        {TABS.map(t => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={`px-4 py-1.5 text-xs font-medium rounded-t-md transition-colors
              ${tab === t ? 'bg-surface-700 text-white' : 'text-surface-400 hover:text-white'}`}
          >
            {t}
          </button>
        ))}
      </div>

      {/* Tab content */}
      <div className="flex-1 overflow-y-auto scrollbar-thin p-4">
        {tab === 'Text'       && <TextTab slide={slide} update={update} />}
        {tab === 'Background' && <BackgroundTab slide={slide} update={update} />}
        {tab === 'Notes'      && <NotesTab slide={slide} update={update} />}
      </div>
    </div>
  )
}
