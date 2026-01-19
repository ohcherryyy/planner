import { db, generateId, getTimestamp } from '../database'
import type { Knowledge, CreateKnowledge, UpdateKnowledge } from '../types'

export const knowledgeRepository = {
  // Get all knowledge items
  async getAll(): Promise<Knowledge[]> {
    return db.knowledge.orderBy('updatedAt').reverse().toArray()
  },

  // Get knowledge by ID
  async getById(id: string): Promise<Knowledge | undefined> {
    return db.knowledge.get(id)
  },

  // Get knowledge by category
  async getByCategory(categoryId: string): Promise<Knowledge[]> {
    return db.knowledge
      .where('category')
      .equals(categoryId)
      .toArray()
  },

  // Get knowledge by type
  async getByType(type: string): Promise<Knowledge[]> {
    return db.knowledge
      .where('type')
      .equals(type)
      .toArray()
  },

  // Search knowledge by title or content
  async search(query: string): Promise<Knowledge[]> {
    const lowerQuery = query.toLowerCase()
    return db.knowledge
      .filter(item => 
        item.title.toLowerCase().includes(lowerQuery) ||
        item.content.toLowerCase().includes(lowerQuery) ||
        item.tags.some(tag => tag.toLowerCase().includes(lowerQuery))
      )
      .toArray()
  },

  // Create a new knowledge item
  async create(data: CreateKnowledge): Promise<Knowledge> {
    const now = getTimestamp()
    const knowledge: Knowledge = {
      ...data,
      id: generateId(),
      createdAt: now,
      updatedAt: now
    }
    await db.knowledge.add(knowledge)
    return knowledge
  },

  // Update a knowledge item
  async update(id: string, data: UpdateKnowledge): Promise<Knowledge | undefined> {
    const updatedAt = getTimestamp()
    await db.knowledge.update(id, { ...data, updatedAt })
    return db.knowledge.get(id)
  },

  // Delete a knowledge item
  async delete(id: string): Promise<void> {
    await db.knowledge.delete(id)
  },

  // Get recent knowledge items
  async getRecent(limit: number = 10): Promise<Knowledge[]> {
    return db.knowledge
      .orderBy('updatedAt')
      .reverse()
      .limit(limit)
      .toArray()
  },

  // Get knowledge items by tags
  async getByTag(tag: string): Promise<Knowledge[]> {
    return db.knowledge
      .filter(item => item.tags.includes(tag))
      .toArray()
  },

  // Get all unique tags
  async getAllTags(): Promise<string[]> {
    const items = await db.knowledge.toArray()
    const tagSet = new Set<string>()
    items.forEach(item => {
      item.tags.forEach(tag => tagSet.add(tag))
    })
    return Array.from(tagSet).sort()
  }
}

