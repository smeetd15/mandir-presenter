// Unified file picker — uses Electron dialog when available, falls back to browser input
export function pickImageFile() {
  if (window.electronAPI) {
    return window.electronAPI.pickImage().then(async (path) => {
      if (!path) return null
      const dataUrl = await window.electronAPI.readFileAsDataUrl(path)
      return dataUrl ? { dataUrl, name: path.split('/').pop() } : null
    })
  }
  return browserFilePick('image/*')
}

export function pickVideoFile() {
  if (window.electronAPI) {
    return window.electronAPI.pickVideo().then((path) => {
      if (!path) return null
      return { dataUrl: `file://${path}`, name: path.split('/').pop() }
    })
  }
  return browserFilePick('video/*')
}

function browserFilePick(accept) {
  return new Promise((resolve) => {
    const input = document.createElement('input')
    input.type = 'file'
    input.accept = accept
    input.onchange = () => {
      const file = input.files?.[0]
      if (!file) { resolve(null); return }
      const reader = new FileReader()
      reader.onload = (e) => resolve({ dataUrl: e.target.result, name: file.name })
      reader.onerror = () => resolve(null)
      reader.readAsDataURL(file)
    }
    input.oncancel = () => resolve(null)
    input.click()
  })
}
