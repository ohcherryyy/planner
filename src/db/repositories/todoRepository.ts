import { db, generateId, getTimestamp } from '../database'
import type { Todo, CreateTodo, UpdateTodo } from '../types'

export const todoRepository = {
  // Get all todos
  async getAll(): Promise<Todo[]> {
    return db.todos.toArray()
  },

  // Get todos by date
  async getByDate(date: string): Promise<Todo[]> {
    return db.todos
      .where('date')
      .equals(date)
      .sortBy('order')
  },

  // Get todos within date range
  async getByDateRange(startDate: string, endDate: string): Promise<Todo[]> {
    return db.todos
      .where('date')
      .between(startDate, endDate, true, true)
      .toArray()
  },

  // Get todo by ID
  async getById(id: string): Promise<Todo | undefined> {
    return db.todos.get(id)
  },

  // Create a new todo
  async create(data: CreateTodo): Promise<Todo> {
    const now = getTimestamp()
    const todo: Todo = {
      ...data,
      id: generateId(),
      createdAt: now,
      updatedAt: now
    }
    await db.todos.add(todo)
    return todo
  },

  // Update a todo
  async update(id: string, data: UpdateTodo): Promise<Todo | undefined> {
    const updatedAt = getTimestamp()
    await db.todos.update(id, { ...data, updatedAt })
    return db.todos.get(id)
  },

  // Delete a todo
  async delete(id: string): Promise<void> {
    await db.todos.delete(id)
  },

  // Toggle todo completion
  async toggleComplete(id: string): Promise<Todo | undefined> {
    const todo = await db.todos.get(id)
    if (todo) {
      const updatedAt = getTimestamp()
      await db.todos.update(id, { 
        completed: !todo.completed, 
        updatedAt 
      })
    }
    return db.todos.get(id)
  },

  // Update todo order
  async updateOrder(id: string, order: number): Promise<void> {
    await db.todos.update(id, { order, updatedAt: getTimestamp() })
  },

  // Bulk update orders
  async bulkUpdateOrders(updates: { id: string; order: number }[]): Promise<void> {
    const updatedAt = getTimestamp()
    await db.transaction('rw', db.todos, async () => {
      for (const { id, order } of updates) {
        await db.todos.update(id, { order, updatedAt })
      }
    })
  },

  // Get uncompleted todos before a date (for cleanup)
  async getUncompletedBeforeDate(date: string): Promise<Todo[]> {
    return db.todos
      .where('date')
      .below(date)
      .and(todo => !todo.completed)
      .toArray()
  },

  // Delete todos older than a date
  async deleteOlderThan(date: string): Promise<number> {
    const todosToDelete = await db.todos
      .where('date')
      .below(date)
      .toArray()
    
    const ids = todosToDelete.map(t => t.id)
    await db.todos.bulkDelete(ids)
    return ids.length
  },

  // Move todo to a different date
  async moveToDate(id: string, newDate: string): Promise<Todo | undefined> {
    const updatedAt = getTimestamp()
    await db.todos.update(id, { date: newDate, updatedAt })
    return db.todos.get(id)
  }
}

