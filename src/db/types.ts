// Priority levels for tasks
export type Priority = 'high' | 'medium' | 'low'

// Types for deadline events
export type DeadlineType = 'work' | 'personal' | 'study' | 'other'

// Types for knowledge entries
export type KnowledgeType = 'best-practice' | 'learning' | 'reflection' | 'other'

// Todo item interface
export interface Todo {
  id: string
  title: string
  description?: string
  priority: Priority
  completed: boolean
  date: string // YYYY-MM-DD format
  estimatedTime?: number // in minutes
  tags: string[]
  order: number
  createdAt: number // timestamp
  updatedAt: number // timestamp
}

// Deadline event interface
export interface Deadline {
  id: string
  title: string
  description?: string
  date: string // YYYY-MM-DD format
  time?: string // HH:mm format
  priority: Priority
  type: DeadlineType
  reminder: {
    enabled: boolean
    daysBefore: number[]
  }
  completed: boolean
  createdAt: number
  updatedAt: number
}

// Backlog item interface
export interface Backlog {
  id: string
  title: string
  description?: string
  priority: Priority
  tags: string[]
  estimatedDate?: string // YYYY-MM-DD format
  completed: boolean
  sourceDate?: string // Date it was moved from (if from todo)
  createdAt: number
  updatedAt: number
}

// Knowledge entry interface
export interface Knowledge {
  id: string
  title: string
  content: string // markdown/html content
  category: string // category id
  tags: string[]
  type: KnowledgeType
  createdAt: number
  updatedAt: number
}

// Category interface
export interface Category {
  id: string
  name: string
  parentId?: string
  color: string
  order: number
}

// Cleanup settings interface
export interface CleanupSettings {
  id: string
  autoCleanupEnabled: boolean
  retentionMonths: number // default 2 (current + previous month)
  unfinishedTaskAction: 'move-to-backlog' | 'manual' | 'delete'
  cleanupReminder: boolean
  lastCleanupDate?: number
  lastCleanupCount?: number
}

// Type for creating new items (without id and timestamps)
export type CreateTodo = Omit<Todo, 'id' | 'createdAt' | 'updatedAt'>
export type CreateDeadline = Omit<Deadline, 'id' | 'createdAt' | 'updatedAt'>
export type CreateBacklog = Omit<Backlog, 'id' | 'createdAt' | 'updatedAt'>
export type CreateKnowledge = Omit<Knowledge, 'id' | 'createdAt' | 'updatedAt'>
export type CreateCategory = Omit<Category, 'id'>

// Type for updating items (partial, without id and timestamps)
export type UpdateTodo = Partial<Omit<Todo, 'id' | 'createdAt' | 'updatedAt'>>
export type UpdateDeadline = Partial<Omit<Deadline, 'id' | 'createdAt' | 'updatedAt'>>
export type UpdateBacklog = Partial<Omit<Backlog, 'id' | 'createdAt' | 'updatedAt'>>
export type UpdateKnowledge = Partial<Omit<Knowledge, 'id' | 'createdAt' | 'updatedAt'>>
export type UpdateCategory = Partial<Omit<Category, 'id'>>

