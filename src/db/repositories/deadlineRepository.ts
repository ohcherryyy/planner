import { db, generateId, getTimestamp } from '../database'
import type { Deadline, CreateDeadline, UpdateDeadline } from '../types'

export const deadlineRepository = {
  // Get all deadlines
  async getAll(): Promise<Deadline[]> {
    return db.deadlines.toArray()
  },

  // Get deadlines by date
  async getByDate(date: string): Promise<Deadline[]> {
    return db.deadlines
      .where('date')
      .equals(date)
      .toArray()
  },

  // Get deadlines within date range (for monthly view)
  async getByDateRange(startDate: string, endDate: string): Promise<Deadline[]> {
    return db.deadlines
      .where('date')
      .between(startDate, endDate, true, true)
      .toArray()
  },

  // Get upcoming deadlines (from today onwards)
  async getUpcoming(limit?: number): Promise<Deadline[]> {
    const today = new Date().toISOString().split('T')[0]
    const query = db.deadlines
      .where('date')
      .aboveOrEqual(today)
      .and(d => !d.completed)
    
    const results = await query.sortBy('date')
    return limit ? results.slice(0, limit) : results
  },

  // Get deadline by ID
  async getById(id: string): Promise<Deadline | undefined> {
    return db.deadlines.get(id)
  },

  // Create a new deadline
  async create(data: CreateDeadline): Promise<Deadline> {
    const now = getTimestamp()
    const deadline: Deadline = {
      ...data,
      id: generateId(),
      createdAt: now,
      updatedAt: now
    }
    await db.deadlines.add(deadline)
    return deadline
  },

  // Update a deadline
  async update(id: string, data: UpdateDeadline): Promise<Deadline | undefined> {
    const updatedAt = getTimestamp()
    await db.deadlines.update(id, { ...data, updatedAt })
    return db.deadlines.get(id)
  },

  // Delete a deadline
  async delete(id: string): Promise<void> {
    await db.deadlines.delete(id)
  },

  // Toggle deadline completion
  async toggleComplete(id: string): Promise<Deadline | undefined> {
    const deadline = await db.deadlines.get(id)
    if (deadline) {
      const updatedAt = getTimestamp()
      await db.deadlines.update(id, { 
        completed: !deadline.completed, 
        updatedAt 
      })
    }
    return db.deadlines.get(id)
  },

  // Get deadlines by type
  async getByType(type: string): Promise<Deadline[]> {
    return db.deadlines
      .where('type')
      .equals(type)
      .toArray()
  },

  // Get overdue deadlines
  async getOverdue(): Promise<Deadline[]> {
    const today = new Date().toISOString().split('T')[0]
    return db.deadlines
      .where('date')
      .below(today)
      .and(d => !d.completed)
      .toArray()
  }
}

