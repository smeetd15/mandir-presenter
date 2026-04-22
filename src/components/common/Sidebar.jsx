import React from 'react'
import { LayoutDashboard, Image, ListMusic, BookOpen, Settings } from 'lucide-react'
import useStore from '../../store/useStore.js'

const tabs = [
  { id: 'editor',   icon: LayoutDashboard, label: 'Editor' },
  { id: 'media',    icon: Image,           label: 'Media' },
  { id: 'playlist', icon: ListMusic,       label: 'Playlist' },
  { id: 'satsang',  icon: BookOpen,        label: 'Diksha' },
  { id: 'settings', icon: Settings,        label: 'Settings' },
]

export default function Sidebar() {
  const { activeTab, setActiveTab } = useStore()

  return (
    <nav className="w-16 flex flex-col items-center py-3 gap-1 bg-surface-800 border-r border-surface-700 flex-shrink-0">
      {tabs.map(({ id, icon: Icon, label }) => (
        <button
          key={id}
          onClick={() => setActiveTab(id)}
          title={label}
          className={`w-12 h-12 flex flex-col items-center justify-center rounded-lg gap-0.5 transition-colors
            ${activeTab === id
              ? 'bg-accent text-white'
              : 'text-surface-400 hover:text-white hover:bg-surface-700'}`}
        >
          <Icon size={18} />
          <span className="text-[9px] font-medium leading-none">{label}</span>
        </button>
      ))}
    </nav>
  )
}
