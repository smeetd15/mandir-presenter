import React from 'react'

// Renders a slide's visual content — used in editor preview and output window
export default function SlideCanvas({ slide, scale = 1, className = '' }) {
  if (!slide) return (
    <div className={`w-full h-full bg-black flex items-center justify-center ${className}`}>
      <span className="text-surface-500 text-sm">No slide selected</span>
    </div>
  )

  const bgStyle = {}
  if (slide.bgType === 'color') {
    bgStyle.backgroundColor = slide.bgColor || '#000'
  } else if (slide.bgType === 'image' && slide.bgImage) {
    bgStyle.backgroundImage = `url(${slide.bgImage})`
    bgStyle.backgroundSize = 'cover'
    bgStyle.backgroundPosition = 'center'
  }

  const alignItems = { top: 'flex-start', center: 'center', bottom: 'flex-end' }

  return (
    <div
      className={`relative w-full h-full overflow-hidden ${className}`}
      style={bgStyle}
    >
      {/* Video background */}
      {slide.bgType === 'video' && slide.bgVideo && (
        <video
          key={slide.bgVideo}
          autoPlay loop muted
          className="absolute inset-0 w-full h-full object-cover"
          style={{ opacity: slide.bgOpacity ?? 1 }}
        >
          <source src={slide.bgVideo} />
        </video>
      )}

      {/* Background overlay for image/video dimming */}
      {(slide.bgType === 'image' || slide.bgType === 'video') && (
        <div
          className="absolute inset-0"
          style={{ backgroundColor: `rgba(0,0,0,${1 - (slide.bgOpacity ?? 1)})` }}
        />
      )}

      {/* Text content */}
      <div
        className="absolute inset-0 flex flex-col p-[8%]"
        style={{ alignItems: alignItems[slide.textAlign] || 'center',
                 justifyContent: alignItems[slide.textVerticalAlign] || 'center' }}
      >
        <p
          style={{
            fontFamily: slide.fontFamily || 'Arial',
            fontSize: `${(slide.fontSize || 72) * scale}px`,
            color: slide.fontColor || '#fff',
            fontWeight: slide.fontWeight || 'normal',
            fontStyle: slide.fontStyle || 'normal',
            textAlign: slide.textAlign || 'center',
            lineHeight: 1.25,
            whiteSpace: 'pre-wrap',
            wordBreak: 'break-word',
            textShadow: '0 2px 8px rgba(0,0,0,0.6)',
          }}
        >
          {slide.text}
        </p>
      </div>
    </div>
  )
}
