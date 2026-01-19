import { create } from 'zustand'
import type { Deadline, CreateDeadline, UpdateDeadline } from '../db/types'
import { deadlineRepository } from '../db/repositories/deadlineRepository'

interface DeadlineState {
  deadlines: Deadline[]
  isLoading: boolean
  error: string | null
  
  // Actions
  loadDeadlines: (startDate: string, endDate: string) => Promise<void>
  loadAllDeadlines: () => Promise<void>
  addDeadline: (data: CreateDeadline) => Promise<void>
  updateDeadline: (id: string, data: UpdateDeadline) => Promise<void>
  deleteDeadline: (id: string) => Promise<void>
  toggleComplete: (id: string) => Promise<void>
  getUpcoming: (limit?: number) => Promise<Deadline[]>
}

export const useDeadlineStore = create<DeadlineState>((set, get) => ({
  deadlines: [],
  isLoading: false,
  error: null,

  loadDeadlines: async (startDate, endDate) => {
    set({ isLoading: true, error: null })
    try {
      const deadlines = await deadlineRepository.getByDateRange(startDate, endDate)
      set({ deadlines, isLoading: false })
    } catch (error) {
      set({ error: '加载截止日期失败', isLoading: false })
      console.error('Failed to load deadlines:', error)
    }
  },

  loadAllDeadlines: async () => {
    set({ isLoading: true, error: null })
    try {
      const deadlines = await deadlineRepository.getAll()
      set({ deadlines, isLoading: false })
    } catch (error) {
      set({ error: '加载截止日期失败', isLoading: false })
      console.error('Failed to load deadlines:', error)
    }
  },

  addDeadline: async (data) => {
    set({ isLoading: true, error: null })
    try {
      const newDeadline = await deadlineRepository.create(data)
      set(state => ({ 
        deadlines: [...state.deadlines, newDeadline],
        isLoading: false 
      }))
    } catch (error) {
      set({ error: '添加截止日期失败', isLoading: false })
      console.error('Failed to add deadline:', error)
    }
  },

  updateDeadline: async (id, data) => {
    set({ isLoading: true, error: null })
    try {
      const updated = await deadlineRepository.update(id, data)
      if (updated) {
        set(state => ({
          deadlines: state.deadlines.map(d => d.id === id ? updated : d),
          isLoading: false
        }))
      }
    } catch (error) {
      set({ error: '更新截止日期失败', isLoading: false })
      console.error('Failed to update deadline:', error)
    }
  },

  deleteDeadline: async (id) => {
    set({ isLoading: true, error: null })
    try {
      await deadlineRepository.delete(id)
      set(state => ({
        deadlines: state.deadlines.filter(d => d.id !== id),
        isLoading: false
      }))
    } catch (error) {
      set({ error: '删除截止日期失败', isLoading: false })
      console.error('Failed to delete deadline:', error)
    }
  },

  toggleComplete: async (id) => {
    try {
      const updated = await deadlineRepository.toggleComplete(id)
      if (updated) {
        set(state => ({
          deadlines: state.deadlines.map(d => d.id === id ? updated : d)
        }))
      }
    } catch (error) {
      set({ error: '更新状态失败' })
      console.error('Failed to toggle deadline:', error)
    }
  },

  getUpcoming: async (limit = 5) => {
    try {
      return await deadlineRepository.getUpcoming(limit)
    } catch (error) {
      console.error('Failed to get upcoming deadlines:', error)
      return []
    }
  }
}))

