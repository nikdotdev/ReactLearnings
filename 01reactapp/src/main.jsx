import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import Cool from './Cool.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
    <Cool />
  </StrictMode>,
)
