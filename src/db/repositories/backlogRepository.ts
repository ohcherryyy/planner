import { db, generateId, getTimestamp } from '../database'
import type { Backlog, CreateBacklog, UpdateBacklog, Todo, CreateTodo } from '../types'
import { todoRepository } from './todoRepository'

export const backlogRepository = {
  // Get all backlog items
  async getAll(): Promise<Backlog[]> {
    return db.backlog.orderBy('createdAt').reverse().toArray()
  },

  // Get pending backlog items
  async getPending(): Promise<Backlog[]> {
    return db.backlog
      .filter(item => !item.completed)
      .sortBy('createdAt')
  },

  // Get completed backlog items
  async getCompleted(): Promise<Backlog[]> {
    return db.backlog
      .filter(item => item.completed)
      .sortBy('createdAt')
  },

  // Get backlog by ID
  async getById(id: string): Promise<Backlog | undefined> {
    return db.backlog.get(id)
  },

  // Create a new backlog item
  async create(data: CreateBacklog): Promise<Backlog> {
    const now = getTimestamp()
    const backlog: Backlog = {
      ...data,
      id: generateId(),
      createdAt: now,
      updatedAt: now
    }
    await db.backlog.add(backlog)
    return backlog
  },

  // Update a backlog item
  async update(id: string, data: UpdateBacklog): Promise<Backlog | undefined> {
    const updatedAt = getTimestamp()
    await db.backlog.update(id, { ...data, updatedAt })
    return db.backlog.get(id)
  },

  // Delete a backlog item
  async delete(id: string): Promise<void> {
    await db.backlog.delete(id)
  },

  // Toggle backlog item completion
  async toggleComplete(id: string): Promise<Backlog | undefined> {
    const item = await db.backlog.get(id)
    if (item) {
      const updatedAt = getTimestamp()
      await db.backlog.update(id, { 
        completed: !item.completed, 
        updatedAt 
      })
    }
    return db.backlog.get(id)
  },

  // Add backlog item to today's todos
  async addToTodo(id: string, date: string): Promise<Todo> {
    const backlogItem = await db.backlog.get(id)
    if (!backlogItem) {
      throw new Error('Backlog item not found')
    }

    // Get the max order for the target date
    const existingTodos = await todoRepository.getByDate(date)
    const maxOrder = existingTodos.reduce((max, t) => Math.max(max, t.order), 0)

    // Create todo from backlog item
    const todoData: CreateTodo = {
      title: backlogItem.title,
      description: backlogItem.description,
      priority: backlogItem.priority,
      completed: false,
      date,
      tags: backlogItem.tags,
      order: maxOrder + 1
    }

    const newTodo = await todoRepository.create(todoData)
    return newTodo
  },

  // Move todo to backlog (for cleanup)
  async createFromTodo(todo: Todo): Promise<Backlog> {
    const backlogData: CreateBacklog = {
      title: todo.title,
      description: todo.description,
      priority: todo.priority,
      tags: todo.tags,
      completed: false,
      sourceDate: todo.date
    }
    return this.create(backlogData)
  },

  // Bulk create from todos (for cleanup)
  async bulkCreateFromTodos(todos: Todo[]): Promise<Backlog[]> {
    const now = getTimestamp()
    const backlogItems: Backlog[] = todos.map(todo => ({
      id: generateId(),
      title: todo.title,
      description: todo.description,
      priority: todo.priority,
      tags: todo.tags,
      completed: false,
      sourceDate: todo.date,
      createdAt: now,
      updatedAt: now
    }))

    await db.backlog.bulkAdd(backlogItems)
    return backlogItems
  },

  // Get backlog items by priority
  async getByPriority(priority: string): Promise<Backlog[]> {
    return db.backlog
      .filter(item => item.priority === priority)
      .toArray()
  }
}

