const { contextBridge, ipcRenderer } = require('electron')

// Expose a safe API to the renderer process
contextBridge.exposeInMainWorld('electronAPI', {
  // Slide output
  showSlide: (slideData) => ipcRenderer.send('show-slide', slideData),
  clearOutput: () => ipcRenderer.send('clear-output'),
  showLowerThird: (data) => ipcRenderer.send('show-lower-third', data),

  // Window management
  getDisplays: () => ipcRenderer.invoke('get-displays'),
  openOutputWindow: (displayId) => ipcRenderer.invoke('open-output-window', displayId),
  closeOutputWindow: () => ipcRenderer.invoke('close-output-window'),
  openStageWindow: (displayId) => ipcRenderer.invoke('open-stage-window', displayId),

  // File system
  pickImage: () => ipcRenderer.invoke('pick-image'),
  pickVideo: () => ipcRenderer.invoke('pick-video'),
  readFileAsDataUrl: (path) => ipcRenderer.invoke('read-file-as-data-url', path),
  exportPresentation: (data) => ipcRenderer.invoke('export-presentation', data),
  importPresentation: () => ipcRenderer.invoke('import-presentation'),

  // Listen for events from main process
  onReceiveSlide: (cb) => ipcRenderer.on('receive-slide', (_e, data) => cb(data)),
  onReceiveSlideStage: (cb) => ipcRenderer.on('receive-slide-stage', (_e, data) => cb(data)),
  onClearOutput: (cb) => ipcRenderer.on('clear-output', () => cb()),
  onLowerThird: (cb) => ipcRenderer.on('lower-third', (_e, data) => cb(data)),

  // Remove listeners (cleanup)
  removeAllListeners: (channel) => ipcRenderer.removeAllListeners(channel),
})
