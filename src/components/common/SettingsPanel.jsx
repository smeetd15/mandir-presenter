import React, { useState } from 'react'
import { Monitor, Keyboard, Info } from 'lucide-react'

const SHORTCUTS = [
  { action: 'Next slide', keys: '→ / Space / ↓' },
  { action: 'Previous slide', keys: '← / ↑' },
  { action: 'Clear output', keys: 'Escape' },
  { action: 'Send slide live', keys: 'Double-click thumbnail' },
]

export default function SettingsPanel() {
  const [tab, setTab] = useState('display')

  return (
    <div className="flex flex-1 overflow-hidden">
      {/* Settings nav */}
      <div className="w-44 border-r border-surface-700 flex flex-col p-3 gap-1 flex-shrink-0">
        {[['display', Monitor, 'Display'], ['keyboard', Keyboard, 'Shortcuts'], ['about', Info, 'About']].map(([id, Icon, label]) => (
          <button key={id} onClick={() => setTab(id)}
            className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm transition-colors
              ${tab === id ? 'bg-surface-600 text-white' : 'text-surface-400 hover:text-white hover:bg-surface-700'}`}>
            <Icon size={14} /> {label}
          </button>
        ))}
      </div>

      <div className="flex-1 overflow-y-auto scrollbar-thin p-6">
        {tab === 'display' && (
          <div className="max-w-lg">
            <h2 className="text-base font-semibold mb-4">Display Settings</h2>
            <p className="text-sm text-surface-400 mb-4">
              Use the <strong className="text-white">Output Controls</strong> panel on the right side to select your projector display and open the output window.
            </p>
            <div className="bg-surface-700 rounded-xl p-4 border border-surface-600">
              <p className="text-sm text-surface-300">
                <strong className="text-white">Multi-screen setup:</strong> Connect your projector or second display, then click "Open Output" in the right panel. The output window will open fullscreen on that display.
              </p>
            </div>
            <div className="bg-surface-700 rounded-xl p-4 border border-surface-600 mt-3">
              <p className="text-sm text-surface-300">
                <strong className="text-white">Stage Display:</strong> Opens a separate window showing the current slide, speaker notes, and live clock — intended for the presenter's personal monitor.
              </p>
            </div>
          </div>
        )}

        {tab === 'keyboard' && (
          <div className="max-w-lg">
            <h2 className="text-base font-semibold mb-4">Keyboard Shortcuts</h2>
            <div className="rounded-xl border border-surface-600 overflow-hidden">
              {SHORTCUTS.map((s, i) => (
                <div key={i} className={`flex justify-between items-center px-4 py-3 ${i > 0 ? 'border-t border-surface-600' : ''}`}>
                  <span className="text-sm text-surface-300">{s.action}</span>
                  <kbd className="bg-surface-700 text-white text-xs px-2 py-1 rounded font-mono border border-surface-500">{s.keys}</kbd>
                </div>
              ))}
            </div>
          </div>
        )}

        {tab === 'about' && (
          <div className="max-w-lg">
            <h2 className="text-base font-semibold mb-1">Mandir Presenter</h2>
            <p className="text-surface-400 text-sm mb-6">Version 1.0.0</p>
            <div className="space-y-3 text-sm text-surface-300">
              <p>A desktop presentation application built for Mandir and Satsang events, supporting live slide output, Satsang Diksha integration, and multi-screen display.</p>
              <p className="text-surface-500">Built with Electron · React · Zustand · Tailwind CSS</p>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
