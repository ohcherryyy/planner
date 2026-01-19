import { db, generateId } from '../database'
import type { Category, CreateCategory, UpdateCategory } from '../types'

export const categoryRepository = {
  // Get all categories
  async getAll(): Promise<Category[]> {
    return db.categories.orderBy('order').toArray()
  },

  // Get category by ID
  async getById(id: string): Promise<Category | undefined> {
    return db.categories.get(id)
  },

  // Get root categories (no parent)
  async getRootCategories(): Promise<Category[]> {
    return db.categories
      .filter(cat => !cat.parentId)
      .sortBy('order')
  },

  // Get child categories
  async getChildren(parentId: string): Promise<Category[]> {
    return db.categories
      .where('parentId')
      .equals(parentId)
      .sortBy('order')
  },

  // Create a new category
  async create(data: CreateCategory): Promise<Category> {
    const category: Category = {
      ...data,
      id: generateId()
    }
    await db.categories.add(category)
    return category
  },

  // Update a category
  async update(id: string, data: UpdateCategory): Promise<Category | undefined> {
    await db.categories.update(id, data)
    return db.categories.get(id)
  },

  // Delete a category
  async delete(id: string): Promise<void> {
    // Also delete child categories
    const children = await this.getChildren(id)
    for (const child of children) {
      await this.delete(child.id)
    }
    await db.categories.delete(id)
  },

  // Update category order
  async updateOrder(id: string, order: number): Promise<void> {
    await db.categories.update(id, { order })
  },

  // Bulk update orders
  async bulkUpdateOrders(updates: { id: string; order: number }[]): Promise<void> {
    await db.transaction('rw', db.categories, async () => {
      for (const { id, order } of updates) {
        await db.categories.update(id, { order })
      }
    })
  },

  // Check if category has knowledge items
  async hasKnowledge(categoryId: string): Promise<boolean> {
    const count = await db.knowledge
      .where('category')
      .equals(categoryId)
      .count()
    return count > 0
  },

  // Get category with children count
  async getCategoryStats(): Promise<Array<Category & { knowledgeCount: number }>> {
    const categories = await this.getAll()
    const stats = await Promise.all(
      categories.map(async (cat) => {
        const count = await db.knowledge
          .where('category')
          .equals(cat.id)
          .count()
        return { ...cat, knowledgeCount: count }
      })
    )
    return stats
  }
}

