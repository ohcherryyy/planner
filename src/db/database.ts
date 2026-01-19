import Dexie, { type Table } from 'dexie'
import type { 
  Todo, 
  Deadline, 
  Backlog, 
  Knowledge, 
  Category, 
  CleanupSettings 
} from './types'

// Define the database
class PlannerDB extends Dexie {
  todos!: Table<Todo, string>
  deadlines!: Table<Deadline, string>
  backlog!: Table<Backlog, string>
  knowledge!: Table<Knowledge, string>
  categories!: Table<Category, string>
  cleanupSettings!: Table<CleanupSettings, string>

  constructor() {
    super('PlannerDB')
    
    this.version(1).stores({
      // Primary key is 'id', with indexes on commonly queried fields
      todos: 'id, date, completed, priority, createdAt, [date+completed]',
      deadlines: 'id, date, completed, type, priority, createdAt',
      backlog: 'id, completed, priority, createdAt',
      knowledge: 'id, category, type, createdAt, updatedAt',
      categories: 'id, name, parentId, order',
      cleanupSettings: 'id'
    })
  }
}

// Create and export the database instance
export const db = new PlannerDB()

// Initialize default cleanup settings if not exists
export async function initializeDatabase() {
  const existingSettings = await db.cleanupSettings.get('default')
  
  if (!existingSettings) {
    await db.cleanupSettings.add({
      id: 'default',
      autoCleanupEnabled: false,
      retentionMonths: 2,
      unfinishedTaskAction: 'manual',
      cleanupReminder: true,
      lastCleanupDate: undefined,
      lastCleanupCount: undefined
    })
  }

  // Add some default categories if none exist
  const categoryCount = await db.categories.count()
  if (categoryCount === 0) {
    const defaultCategories: Category[] = [
      { id: 'work', name: '工作', color: '#3b82f6', order: 1 },
      { id: 'learning', name: '学习', color: '#8b5cf6', order: 2 },
      { id: 'life', name: '生活', color: '#10b981', order: 3 },
      { id: 'other', name: '其他', color: '#6b7280', order: 4 }
    ]
    await db.categories.bulkAdd(defaultCategories)
  }
}

// Generate unique ID
export function generateId(): string {
  return `${Date.now()}-${Math.random().toString(36).substring(2, 9)}`
}

// Get current timestamp
export function getTimestamp(): number {
  return Date.now()
}

