import React from 'react'
import { Play, Eye } from 'lucide-react'
import useStore from '../../store/useStore.js'
import SlideCanvas from '../common/SlideCanvas.jsx'
import { sendSlideToOutput } from '../../utils/outputChannel.js'

export default function SlidePreviewLarge({ slide, presId }) {
  const { setLiveSlide, liveSlide } = useStore()
  const isLive = liveSlide?.id === slide?.id

  const sendLive = () => {
    setLiveSlide(slide)
    sendSlideToOutput(slide)
  }

  return (
    <div className="flex-shrink-0 p-4 border-b border-surface-700 bg-surface-800">
      <div className="relative mx-auto" style={{ maxWidth: 480 }}>
        {/* Preview canvas — 16:9 */}
        <div className="w-full rounded-lg overflow-hidden border border-surface-600 shadow-xl"
          style={{ paddingBottom: '56.25%', position: 'relative' }}>
          <div className="absolute inset-0">
            <SlideCanvas slide={slide} scale={0.5} />
          </div>
        </div>

        {/* Live badge */}
        {isLive && (
          <div className="absolute top-2 left-2 bg-red-600 text-white text-[10px] font-bold px-1.5 py-0.5 rounded flex items-center gap-1">
            <span className="w-1.5 h-1.5 bg-white rounded-full animate-pulse" />
            LIVE
          </div>
        )}

        {/* Send live button */}
        <button
          onClick={sendLive}
          className="absolute bottom-2 right-2 flex items-center gap-1.5 bg-accent hover:bg-accent-dark text-white text-xs font-medium px-3 py-1.5 rounded-lg shadow-lg transition-colors"
        >
          <Play size={12} /> Send Live
        </button>
      </div>
    </div>
  )
}
