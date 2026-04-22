import React from 'react'
import { Bold, Italic, AlignLeft, AlignCenter, AlignRight } from 'lucide-react'

const FONTS = ['Arial', 'Georgia', 'Times New Roman', 'Verdana', 'Trebuchet MS', 'Impact', 'Courier New', 'Palatino']
const SIZES = [24, 32, 40, 48, 56, 64, 72, 80, 96, 112, 128]

export default function TextTab({ slide, update }) {
  return (
    <div className="flex flex-col gap-4">
      {/* Slide title */}
      <div>
        <label className="block text-xs text-surface-400 mb-1">Slide Title</label>
        <input
          value={slide.title}
          onChange={e => update({ title: e.target.value })}
          className="w-full bg-surface-700 text-white text-sm rounded-md px-3 py-2 outline-none focus:ring-1 focus:ring-accent"
          placeholder="Slide title..."
        />
      </div>

      {/* Main text area */}
      <div>
        <label className="block text-xs text-surface-400 mb-1">Slide Text</label>
        <textarea
          value={slide.text}
          onChange={e => update({ text: e.target.value })}
          rows={5}
          className="w-full bg-surface-700 text-white text-sm rounded-md px-3 py-2 outline-none focus:ring-1 focus:ring-accent resize-none scrollbar-thin"
          placeholder="Type your slide text here..."
        />
      </div>

      {/* Font family + size */}
      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="block text-xs text-surface-400 mb-1">Font</label>
          <select
            value={slide.fontFamily}
            onChange={e => update({ fontFamily: e.target.value })}
            className="w-full bg-surface-700 text-white text-sm rounded-md px-2 py-2 outline-none focus:ring-1 focus:ring-accent"
          >
            {FONTS.map(f => <option key={f} value={f}>{f}</option>)}
          </select>
        </div>
        <div>
          <label className="block text-xs text-surface-400 mb-1">Size</label>
          <select
            value={slide.fontSize}
            onChange={e => update({ fontSize: Number(e.target.value) })}
            className="w-full bg-surface-700 text-white text-sm rounded-md px-2 py-2 outline-none focus:ring-1 focus:ring-accent"
          >
            {SIZES.map(s => <option key={s} value={s}>{s}px</option>)}
          </select>
        </div>
      </div>

      {/* Font color */}
      <div>
        <label className="block text-xs text-surface-400 mb-1">Text Color</label>
        <div className="flex items-center gap-2">
          <input
            type="color"
            value={slide.fontColor}
            onChange={e => update({ fontColor: e.target.value })}
            className="w-10 h-8 rounded cursor-pointer bg-transparent border-0"
          />
          <input
            value={slide.fontColor}
            onChange={e => update({ fontColor: e.target.value })}
            className="flex-1 bg-surface-700 text-white text-sm rounded-md px-3 py-1.5 outline-none focus:ring-1 focus:ring-accent font-mono"
          />
        </div>
      </div>

      {/* Style buttons */}
      <div>
        <label className="block text-xs text-surface-400 mb-1">Style</label>
        <div className="flex gap-2">
          <button
            onClick={() => update({ fontWeight: slide.fontWeight === 'bold' ? 'normal' : 'bold' })}
            className={`p-2 rounded-md border transition-colors ${
              slide.fontWeight === 'bold'
                ? 'bg-accent border-accent text-white'
                : 'border-surface-600 text-surface-400 hover:text-white'
            }`}
          ><Bold size={14} /></button>
          <button
            onClick={() => update({ fontStyle: slide.fontStyle === 'italic' ? 'normal' : 'italic' })}
            className={`p-2 rounded-md border transition-colors ${
              slide.fontStyle === 'italic'
                ? 'bg-accent border-accent text-white'
                : 'border-surface-600 text-surface-400 hover:text-white'
            }`}
          ><Italic size={14} /></button>
        </div>
      </div>

      {/* Text alignment (horizontal) */}
      <div>
        <label className="block text-xs text-surface-400 mb-1">Horizontal Align</label>
        <div className="flex gap-2">
          {[['left', AlignLeft], ['center', AlignCenter], ['right', AlignRight]].map(([val, Icon]) => (
            <button key={val}
              onClick={() => update({ textAlign: val })}
              className={`p-2 rounded-md border transition-colors ${
                slide.textAlign === val
                  ? 'bg-accent border-accent text-white'
                  : 'border-surface-600 text-surface-400 hover:text-white'
              }`}
            ><Icon size={14} /></button>
          ))}
        </div>
      </div>

      {/* Vertical alignment */}
      <div>
        <label className="block text-xs text-surface-400 mb-1">Vertical Align</label>
        <div className="flex gap-2">
          {['top', 'center', 'bottom'].map(val => (
            <button key={val}
              onClick={() => update({ textVerticalAlign: val })}
              className={`px-3 py-1 rounded-md text-xs border transition-colors capitalize ${
                slide.textVerticalAlign === val
                  ? 'bg-accent border-accent text-white'
                  : 'border-surface-600 text-surface-400 hover:text-white'
              }`}
            >{val}</button>
          ))}
        </div>
      </div>

      {/* Transition */}
      <div>
        <label className="block text-xs text-surface-400 mb-1">Transition</label>
        <select
          value={slide.transition}
          onChange={e => update({ transition: e.target.value })}
          className="w-full bg-surface-700 text-white text-sm rounded-md px-2 py-2 outline-none focus:ring-1 focus:ring-accent"
        >
          <option value="none">None</option>
          <option value="fade">Fade</option>
          <option value="slide">Slide</option>
        </select>
      </div>
    </div>
  )
}
