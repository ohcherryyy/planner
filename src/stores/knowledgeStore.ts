import { create } from 'zustand'
import type { Knowledge, CreateKnowledge, UpdateKnowledge, Category, CreateCategory, UpdateCategory } from '../db/types'
import { knowledgeRepository } from '../db/repositories/knowledgeRepository'
import { categoryRepository } from '../db/repositories/categoryRepository'

interface KnowledgeState {
  knowledgeItems: Knowledge[]
  categories: Category[]
  isLoading: boolean
  error: string | null
  
  // Knowledge Actions
  loadKnowledge: () => Promise<void>
  searchKnowledge: (query: string) => Promise<void>
  addKnowledge: (data: CreateKnowledge) => Promise<void>
  updateKnowledge: (id: string, data: UpdateKnowledge) => Promise<void>
  deleteKnowledge: (id: string) => Promise<void>
  
  // Category Actions
  loadCategories: () => Promise<void>
  addCategory: (data: CreateCategory) => Promise<void>
  updateCategory: (id: string, data: UpdateCategory) => Promise<void>
  deleteCategory: (id: string) => Promise<void>
}

export const useKnowledgeStore = create<KnowledgeState>((set) => ({
  knowledgeItems: [],
  categories: [],
  isLoading: false,
  error: null,

  // Knowledge Actions
  loadKnowledge: async () => {
    set({ isLoading: true, error: null })
    try {
      const knowledgeItems = await knowledgeRepository.getAll()
      set({ knowledgeItems, isLoading: false })
    } catch (error) {
      set({ error: '加载知识库失败', isLoading: false })
      console.error('Failed to load knowledge:', error)
    }
  },

  searchKnowledge: async (query) => {
    set({ isLoading: true, error: null })
    try {
      const knowledgeItems = await knowledgeRepository.search(query)
      set({ knowledgeItems, isLoading: false })
    } catch (error) {
      set({ error: '搜索失败', isLoading: false })
      console.error('Failed to search knowledge:', error)
    }
  },

  addKnowledge: async (data) => {
    set({ isLoading: true, error: null })
    try {
      const newKnowledge = await knowledgeRepository.create(data)
      set(state => ({ 
        knowledgeItems: [newKnowledge, ...state.knowledgeItems],
        isLoading: false 
      }))
    } catch (error) {
      set({ error: '添加知识条目失败', isLoading: false })
      console.error('Failed to add knowledge:', error)
    }
  },

  updateKnowledge: async (id, data) => {
    set({ isLoading: true, error: null })
    try {
      const updated = await knowledgeRepository.update(id, data)
      if (updated) {
        set(state => ({
          knowledgeItems: state.knowledgeItems.map(k => k.id === id ? updated : k),
          isLoading: false
        }))
      }
    } catch (error) {
      set({ error: '更新知识条目失败', isLoading: false })
      console.error('Failed to update knowledge:', error)
    }
  },

  deleteKnowledge: async (id) => {
    set({ isLoading: true, error: null })
    try {
      await knowledgeRepository.delete(id)
      set(state => ({
        knowledgeItems: state.knowledgeItems.filter(k => k.id !== id),
        isLoading: false
      }))
    } catch (error) {
      set({ error: '删除知识条目失败', isLoading: false })
      console.error('Failed to delete knowledge:', error)
    }
  },

  // Category Actions
  loadCategories: async () => {
    set({ isLoading: true, error: null })
    try {
      const categories = await categoryRepository.getAll()
      set({ categories, isLoading: false })
    } catch (error) {
      set({ error: '加载分类失败', isLoading: false })
      console.error('Failed to load categories:', error)
    }
  },

  addCategory: async (data) => {
    set({ isLoading: true, error: null })
    try {
      const newCategory = await categoryRepository.create(data)
      set(state => ({ 
        categories: [...state.categories, newCategory],
        isLoading: false 
      }))
    } catch (error) {
      set({ error: '添加分类失败', isLoading: false })
      console.error('Failed to add category:', error)
    }
  },

  updateCategory: async (id, data) => {
    set({ isLoading: true, error: null })
    try {
      const updated = await categoryRepository.update(id, data)
      if (updated) {
        set(state => ({
          categories: state.categories.map(c => c.id === id ? updated : c),
          isLoading: false
        }))
      }
    } catch (error) {
      set({ error: '更新分类失败', isLoading: false })
      console.error('Failed to update category:', error)
    }
  },

  deleteCategory: async (id) => {
    set({ isLoading: true, error: null })
    try {
      await categoryRepository.delete(id)
      set(state => ({
        categories: state.categories.filter(c => c.id !== id),
        isLoading: false
      }))
    } catch (error) {
      set({ error: '删除分类失败', isLoading: false })
      console.error('Failed to delete category:', error)
    }
  }
}))

