import React from 'react'
import ControlApp from './components/ControlApp.jsx'
import OutputWindow from './components/Presenter/OutputWindow.jsx'
import StageDisplay from './components/StageDisplay/StageDisplay.jsx'

// Route to the correct window type based on URL param
export default function App({ mode }) {
  if (mode === 'output') return <OutputWindow />
  if (mode === 'stage') return <StageDisplay />
  return <ControlApp />
}
