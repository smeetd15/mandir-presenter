import React, { useState } from 'react'
import { Send, EyeOff } from 'lucide-react'
import { sendLowerThird } from '../../utils/outputChannel.js'

export default function LowerThirdControl() {
  const [title, setTitle] = useState('')
  const [subtitle, setSubtitle] = useState('')
  const [duration, setDuration] = useState(5)

  const send = () => sendLowerThird({ title, subtitle, duration: Number(duration) })
  const hide = () => sendLowerThird({ title: '', subtitle: '', duration: 0.01 })

  return (
    <div className="flex flex-col gap-2">
      <input
        value={title}
        onChange={e => setTitle(e.target.value)}
        placeholder="Title..."
        className="w-full bg-surface-700 text-white text-xs rounded px-2 py-1.5 outline-none focus:ring-1 focus:ring-accent"
      />
      <input
        value={subtitle}
        onChange={e => setSubtitle(e.target.value)}
        placeholder="Subtitle..."
        className="w-full bg-surface-700 text-white text-xs rounded px-2 py-1.5 outline-none focus:ring-1 focus:ring-accent"
      />
      <div className="flex items-center gap-2">
        <span className="text-[10px] text-surface-400 whitespace-nowrap">Auto-hide (s)</span>
        <input
          type="number" min={0} value={duration}
          onChange={e => setDuration(e.target.value)}
          className="w-16 bg-surface-700 text-white text-xs rounded px-2 py-1 outline-none"
        />
      </div>
      <div className="flex gap-1">
        <button onClick={send}
          className="flex-1 flex items-center justify-center gap-1 bg-accent hover:bg-accent-dark text-white text-xs py-1.5 rounded">
          <Send size={10} /> Show
        </button>
        <button onClick={hide}
          className="flex items-center gap-1 bg-surface-600 hover:bg-surface-500 text-white text-xs px-2 py-1.5 rounded">
          <EyeOff size={10} />
        </button>
      </div>
    </div>
  )
}
