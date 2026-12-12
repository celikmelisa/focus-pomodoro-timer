import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { DilSaglayici } from './i18n/DilContext'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <DilSaglayici>
      <App />
    </DilSaglayici>
  </StrictMode>,
)
