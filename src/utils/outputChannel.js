// Unified slide broadcast — uses Electron IPC when available, BroadcastChannel in browser
let channel = null

function getChannel() {
  if (!channel) channel = new BroadcastChannel('mandir-output')
  return channel
}

export function sendSlideToOutput(slide) {
  if (window.electronAPI) {
    window.electronAPI.showSlide(slide)
  } else {
    getChannel().postMessage({ type: 'show-slide', slide })
  }
}

export function clearOutput() {
  if (window.electronAPI) {
    window.electronAPI.clearOutput()
  } else {
    getChannel().postMessage({ type: 'clear' })
  }
}

export function sendLowerThird(data) {
  if (window.electronAPI) {
    window.electronAPI.showLowerThird(data)
  } else {
    getChannel().postMessage({ type: 'lower-third', data })
  }
}

// Opens the output window — Electron opens a new BrowserWindow, browser opens a new tab
export function openOutputWindow(displayId) {
  if (window.electronAPI) {
    return window.electronAPI.openOutputWindow(displayId)
  }
  window.open('/?mode=output', 'mandir-output', 'width=1280,height=720')
  return Promise.resolve(true)
}

export function closeOutputWindow() {
  if (window.electronAPI) {
    return window.electronAPI.closeOutputWindow()
  }
  getChannel().postMessage({ type: 'close' })
  return Promise.resolve(true)
}

export function openStageWindow(displayId) {
  if (window.electronAPI) {
    return window.electronAPI.openStageWindow(displayId)
  }
  window.open('/?mode=stage', 'mandir-stage', 'width=1200,height=700')
  return Promise.resolve(true)
}

// Listen for incoming messages on the output/stage side
export function listenForSlides({ onSlide, onClear, onLowerThird, onClose }) {
  if (window.electronAPI) {
    window.electronAPI.onReceiveSlide(onSlide)
    window.electronAPI.onClearOutput(onClear)
    window.electronAPI?.onLowerThird?.(onLowerThird)
    return () => {
      window.electronAPI.removeAllListeners('receive-slide')
      window.electronAPI.removeAllListeners('clear-output')
      window.electronAPI.removeAllListeners('lower-third')
    }
  }
  const ch = getChannel()
  const handler = (e) => {
    if (e.data.type === 'show-slide')   onSlide(e.data.slide)
    if (e.data.type === 'clear')        onClear()
    if (e.data.type === 'lower-third')  onLowerThird?.(e.data.data)
    if (e.data.type === 'close')        onClose?.()
  }
  ch.addEventListener('message', handler)
  return () => ch.removeEventListener('message', handler)
}

// Stage display listener (separate channel key for stage)
export function listenForSlideStage({ onSlide }) {
  if (window.electronAPI) {
    window.electronAPI.onReceiveSlideStage(onSlide)
    return () => window.electronAPI.removeAllListeners('receive-slide-stage')
  }
  // Stage shares the same BroadcastChannel — filter show-slide only
  const ch = getChannel()
  const handler = (e) => {
    if (e.data.type === 'show-slide') onSlide(e.data.slide)
  }
  ch.addEventListener('message', handler)
  return () => ch.removeEventListener('message', handler)
}
