import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { initializeDatabase } from './db/database'
import { autoMigrateUnfinishedTasks } from './utils/autoMigrateTasks'

// Initialize database before rendering
initializeDatabase()
  .then(async () => {
    console.log('Database initialized successfully')
    // Auto migrate unfinished tasks from yesterday to backlog
    const migratedCount = await autoMigrateUnfinishedTasks()
    if (migratedCount > 0) {
      console.log(`已自动迁移 ${migratedCount} 个未完成任务到积压列表`)
    }
  })
  .catch((error) => {
    console.error('Failed to initialize database:', error)
  })

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
