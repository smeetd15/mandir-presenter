import React, { useEffect, useRef } from 'react'
import { Play, Pause, RotateCcw } from 'lucide-react'
import useStore from '../../store/useStore.js'

function formatTime(seconds) {
  const m = Math.floor(Math.abs(seconds) / 60).toString().padStart(2, '0')
  const s = (Math.abs(seconds) % 60).toString().padStart(2, '0')
  return `${seconds < 0 ? '-' : ''}${m}:${s}`
}

export default function TimerControl() {
  const { timer, setTimer } = useStore()
  const intervalRef = useRef(null)

  useEffect(() => {
    if (timer.running) {
      intervalRef.current = setInterval(() => {
        // Read fresh state via getState() to avoid stale closure
        const { timer: t, setTimer: set } = useStore.getState()
        const next = t.direction === 'up' ? t.seconds + 1 : t.seconds - 1
        if (t.direction === 'down' && next <= 0) {
          clearInterval(intervalRef.current)
          set({ seconds: 0, running: false })
        } else {
          set({ seconds: next })
        }
      }, 1000)
    } else {
      clearInterval(intervalRef.current)
    }
    return () => clearInterval(intervalRef.current)
  }, [timer.running, timer.direction])

  const toggle = () => setTimer({ running: !timer.running })
  const reset  = () => setTimer({ running: false, seconds: timer.direction === 'down' ? timer.target : 0 })

  return (
    <div className="flex flex-col gap-2">
      <div className="text-center font-mono text-2xl font-bold text-white">
        {formatTime(timer.seconds)}
      </div>

      <div className="flex gap-1.5 justify-center">
        <button onClick={toggle}
          className={`p-1.5 rounded ${timer.running ? 'bg-yellow-600' : 'bg-green-600'} text-white`}>
          {timer.running ? <Pause size={12} /> : <Play size={12} />}
        </button>
        <button onClick={reset} className="p-1.5 rounded bg-surface-600 text-white">
          <RotateCcw size={12} />
        </button>
      </div>

      <div className="flex gap-1 text-[10px]">
        {['up', 'down'].map(d => (
          <button key={d}
            onClick={() => setTimer({ direction: d, running: false, seconds: d === 'down' ? timer.target : 0 })}
            className={`flex-1 py-1 rounded capitalize ${timer.direction === d ? 'bg-accent text-white' : 'bg-surface-600 text-surface-400'}`}>
            Count {d}
          </button>
        ))}
      </div>

      {timer.direction === 'down' && (
        <div>
          <label className="text-[10px] text-surface-500">Target (minutes)</label>
          <input
            type="number" min={1} max={180}
            value={Math.floor(timer.target / 60) || ''}
            onChange={e => setTimer({ target: Number(e.target.value) * 60, seconds: Number(e.target.value) * 60 })}
            className="w-full mt-0.5 bg-surface-700 text-white text-xs rounded px-2 py-1 outline-none"
            placeholder="e.g. 30"
          />
        </div>
      )}
    </div>
  )
}
