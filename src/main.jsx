import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './index.css'

// Determine which mode this window is running in
const params = new URLSearchParams(window.location.search)
const mode = params.get('mode') || 'control'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App mode={mode} />
  </React.StrictMode>
)
