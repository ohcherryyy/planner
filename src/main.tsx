import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { initializeDatabase } from './db/database'

// Initialize database before rendering
initializeDatabase()
  .then(() => {
    console.log('Database initialized successfully')
  })
  .catch((error) => {
    console.error('Failed to initialize database:', error)
  })

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
