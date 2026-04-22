const { app, BrowserWindow, ipcMain, screen, dialog, Menu } = require('electron')
const path = require('path')
const fs = require('fs')

const isDev = process.env.NODE_ENV === 'development'
const VITE_URL = 'http://localhost:5173'

let controlWindow = null  // operator control screen
let outputWindow = null   // audience/projector output screen
let stageWindow = null    // stage display for presenter

function createControlWindow() {
  controlWindow = new BrowserWindow({
    width: 1400,
    height: 900,
    minWidth: 1100,
    minHeight: 700,
    backgroundColor: '#0f0f0f',
    titleBarStyle: 'hiddenInset',
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true,
      nodeIntegration: false,
    },
  })

  isDev
    ? controlWindow.loadURL(VITE_URL)
    : controlWindow.loadFile(path.join(__dirname, '../dist/index.html'))

  controlWindow.on('closed', () => {
    controlWindow = null
    app.quit()
  })
}

function createOutputWindow(displayId) {
  const displays = screen.getAllDisplays()
  const targetDisplay = displays.find(d => d.id === displayId) || displays[displays.length - 1]

  outputWindow = new BrowserWindow({
    x: targetDisplay.bounds.x,
    y: targetDisplay.bounds.y,
    width: targetDisplay.bounds.width,
    height: targetDisplay.bounds.height,
    frame: false,
    alwaysOnTop: true,
    backgroundColor: '#000000',
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true,
      nodeIntegration: false,
    },
  })

  const url = isDev
    ? `${VITE_URL}?mode=output`
    : `file://${path.join(__dirname, '../dist/index.html')}?mode=output`

  outputWindow.loadURL(url)
  outputWindow.setFullScreen(true)

  outputWindow.on('closed', () => { outputWindow = null })
}

function createStageWindow(displayId) {
  const displays = screen.getAllDisplays()
  const targetDisplay = displays.find(d => d.id === displayId) || displays[0]

  stageWindow = new BrowserWindow({
    x: targetDisplay.bounds.x + 50,
    y: targetDisplay.bounds.y + 50,
    width: 1200,
    height: 700,
    backgroundColor: '#111111',
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true,
      nodeIntegration: false,
    },
  })

  const url = isDev
    ? `${VITE_URL}?mode=stage`
    : `file://${path.join(__dirname, '../dist/index.html')}?mode=stage`

  stageWindow.loadURL(url)
  stageWindow.on('closed', () => { stageWindow = null })
}

// ── IPC: slide output broadcasting ──────────────────────────────────────────

ipcMain.on('show-slide', (_event, slideData) => {
  if (outputWindow) outputWindow.webContents.send('receive-slide', slideData)
  if (stageWindow) stageWindow.webContents.send('receive-slide-stage', slideData)
})

ipcMain.on('clear-output', () => {
  if (outputWindow) outputWindow.webContents.send('clear-output')
})

ipcMain.on('show-lower-third', (_event, data) => {
  if (outputWindow) outputWindow.webContents.send('lower-third', data)
})

// ── IPC: window management ───────────────────────────────────────────────────

ipcMain.handle('get-displays', () => screen.getAllDisplays())

ipcMain.handle('open-output-window', (_event, displayId) => {
  if (outputWindow) { outputWindow.close(); outputWindow = null }
  createOutputWindow(displayId)
  return true
})

ipcMain.handle('close-output-window', () => {
  if (outputWindow) { outputWindow.close(); outputWindow = null }
  return true
})

ipcMain.handle('open-stage-window', (_event, displayId) => {
  if (stageWindow) { stageWindow.close(); stageWindow = null }
  createStageWindow(displayId)
  return true
})

// ── IPC: file system ─────────────────────────────────────────────────────────

ipcMain.handle('pick-image', async () => {
  const result = await dialog.showOpenDialog(controlWindow, {
    properties: ['openFile'],
    filters: [{ name: 'Images', extensions: ['jpg','jpeg','png','gif','webp','bmp'] }],
  })
  return result.canceled ? null : result.filePaths[0]
})

ipcMain.handle('pick-video', async () => {
  const result = await dialog.showOpenDialog(controlWindow, {
    properties: ['openFile'],
    filters: [{ name: 'Videos', extensions: ['mp4','webm','mov','avi'] }],
  })
  return result.canceled ? null : result.filePaths[0]
})

ipcMain.handle('read-file-as-data-url', async (_event, filePath) => {
  try {
    const data = fs.readFileSync(filePath)
    const ext = path.extname(filePath).slice(1).toLowerCase()
    const mime = ext === 'svg' ? 'image/svg+xml' : `image/${ext}`
    return `data:${mime};base64,${data.toString('base64')}`
  } catch { return null }
})

ipcMain.handle('export-presentation', async (_event, data) => {
  const result = await dialog.showSaveDialog(controlWindow, {
    defaultPath: `${data.name || 'presentation'}.json`,
    filters: [{ name: 'JSON', extensions: ['json'] }],
  })
  if (!result.canceled) fs.writeFileSync(result.filePath, JSON.stringify(data, null, 2))
  return !result.canceled
})

ipcMain.handle('import-presentation', async () => {
  const result = await dialog.showOpenDialog(controlWindow, {
    properties: ['openFile'],
    filters: [{ name: 'JSON', extensions: ['json'] }],
  })
  if (result.canceled) return null
  try { return JSON.parse(fs.readFileSync(result.filePaths[0], 'utf8')) }
  catch { return null }
})

// ── App lifecycle ─────────────────────────────────────────────────────────────

app.whenReady().then(() => {
  createControlWindow()
  Menu.setApplicationMenu(null)
})

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit()
})

app.on('activate', () => {
  if (BrowserWindow.getAllWindows().length === 0) createControlWindow()
})
