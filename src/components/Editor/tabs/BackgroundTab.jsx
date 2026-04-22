import React from 'react'
import { Image, Video, Square } from 'lucide-react'
import { pickImageFile, pickVideoFile } from '../../../utils/filePicker.js'

export default function BackgroundTab({ slide, update }) {
  const pickImage = async () => {
    const result = await pickImageFile()
    if (result) update({ bgType: 'image', bgImage: result.dataUrl })
  }

  const pickVideo = async () => {
    const result = await pickVideoFile()
    if (result) update({ bgType: 'video', bgVideo: result.dataUrl })
  }

  return (
    <div className="flex flex-col gap-4">
      {/* Background type */}
      <div>
        <label className="block text-xs text-surface-400 mb-2">Background Type</label>
        <div className="flex gap-2">
          {[['color', Square, 'Color'], ['image', Image, 'Image'], ['video', Video, 'Video']].map(([val, Icon, label]) => (
            <button key={val}
              onClick={() => update({ bgType: val })}
              className={`flex-1 flex flex-col items-center gap-1 py-2 rounded-md border text-xs transition-colors ${
                slide.bgType === val
                  ? 'bg-accent border-accent text-white'
                  : 'border-surface-600 text-surface-400 hover:text-white'
              }`}
            >
              <Icon size={14} />{label}
            </button>
          ))}
        </div>
      </div>

      {/* Color picker */}
      {slide.bgType === 'color' && (
        <div>
          <label className="block text-xs text-surface-400 mb-1">Color</label>
          <div className="flex items-center gap-2">
            <input
              type="color"
              value={slide.bgColor}
              onChange={e => update({ bgColor: e.target.value })}
              className="w-10 h-8 rounded cursor-pointer bg-transparent border-0"
            />
            <input
              value={slide.bgColor}
              onChange={e => update({ bgColor: e.target.value })}
              className="flex-1 bg-surface-700 text-white text-sm rounded-md px-3 py-1.5 outline-none focus:ring-1 focus:ring-accent font-mono"
            />
          </div>
          {/* Quick color swatches */}
          <div className="flex gap-2 mt-2 flex-wrap">
            {['#000000','#1a1a2e','#16213e','#0f3460','#1b1b2f','#2d132c','#1a472a','#2c2c54'].map(c => (
              <button key={c} onClick={() => update({ bgColor: c })}
                className="w-6 h-6 rounded border border-surface-500 hover:scale-110 transition-transform"
                style={{ backgroundColor: c }} title={c} />
            ))}
          </div>
        </div>
      )}

      {/* Image picker */}
      {slide.bgType === 'image' && (
        <div>
          <label className="block text-xs text-surface-400 mb-2">Background Image</label>
          <button
            onClick={pickImage}
            className="w-full py-3 border-2 border-dashed border-surface-500 rounded-lg text-sm text-surface-400 hover:border-accent hover:text-accent transition-colors"
          >
            Click to pick image...
          </button>
          {slide.bgImage && (
            <div className="mt-2 rounded overflow-hidden border border-surface-600">
              <img src={slide.bgImage} alt="bg" className="w-full h-24 object-cover" />
            </div>
          )}
        </div>
      )}

      {/* Video picker */}
      {slide.bgType === 'video' && (
        <div>
          <label className="block text-xs text-surface-400 mb-2">Background Video</label>
          <button
            onClick={pickVideo}
            className="w-full py-3 border-2 border-dashed border-surface-500 rounded-lg text-sm text-surface-400 hover:border-accent hover:text-accent transition-colors"
          >
            Click to pick video...
          </button>
          {slide.bgVideo && (
            <p className="mt-1 text-xs text-green-400 truncate">{slide.bgVideo}</p>
          )}
        </div>
      )}

      {/* Opacity (for image/video) */}
      {(slide.bgType === 'image' || slide.bgType === 'video') && (
        <div>
          <label className="block text-xs text-surface-400 mb-1">
            Opacity: {Math.round((slide.bgOpacity ?? 1) * 100)}%
          </label>
          <input
            type="range" min={0} max={1} step={0.05}
            value={slide.bgOpacity ?? 1}
            onChange={e => update({ bgOpacity: Number(e.target.value) })}
            className="w-full accent-orange-500"
          />
        </div>
      )}
    </div>
  )
}
