import { create } from 'zustand'
import type { Backlog, CreateBacklog, UpdateBacklog, Todo } from '../db/types'
import { backlogRepository } from '../db/repositories/backlogRepository'

interface BacklogState {
  backlogItems: Backlog[]
  isLoading: boolean
  error: string | null
  
  // Actions
  loadBacklog: () => Promise<void>
  addBacklog: (data: CreateBacklog) => Promise<void>
  updateBacklog: (id: string, data: UpdateBacklog) => Promise<void>
  deleteBacklog: (id: string) => Promise<void>
  toggleComplete: (id: string) => Promise<void>
  addToTodo: (id: string, date: string) => Promise<Todo>
  createFromTodos: (todos: Todo[]) => Promise<Backlog[]>
}

export const useBacklogStore = create<BacklogState>((set) => ({
  backlogItems: [],
  isLoading: false,
  error: null,

  loadBacklog: async () => {
    set({ isLoading: true, error: null })
    try {
      const backlogItems = await backlogRepository.getAll()
      set({ backlogItems, isLoading: false })
    } catch (error) {
      set({ error: '加载积压任务失败', isLoading: false })
      console.error('Failed to load backlog:', error)
    }
  },

  addBacklog: async (data) => {
    set({ isLoading: true, error: null })
    try {
      const newBacklog = await backlogRepository.create(data)
      set(state => ({ 
        backlogItems: [newBacklog, ...state.backlogItems],
        isLoading: false 
      }))
    } catch (error) {
      set({ error: '添加积压任务失败', isLoading: false })
      console.error('Failed to add backlog:', error)
    }
  },

  updateBacklog: async (id, data) => {
    set({ isLoading: true, error: null })
    try {
      const updated = await backlogRepository.update(id, data)
      if (updated) {
        set(state => ({
          backlogItems: state.backlogItems.map(b => b.id === id ? updated : b),
          isLoading: false
        }))
      }
    } catch (error) {
      set({ error: '更新积压任务失败', isLoading: false })
      console.error('Failed to update backlog:', error)
    }
  },

  deleteBacklog: async (id) => {
    set({ isLoading: true, error: null })
    try {
      await backlogRepository.delete(id)
      set(state => ({
        backlogItems: state.backlogItems.filter(b => b.id !== id),
        isLoading: false
      }))
    } catch (error) {
      set({ error: '删除积压任务失败', isLoading: false })
      console.error('Failed to delete backlog:', error)
    }
  },

  toggleComplete: async (id) => {
    try {
      const updated = await backlogRepository.toggleComplete(id)
      if (updated) {
        set(state => ({
          backlogItems: state.backlogItems.map(b => b.id === id ? updated : b)
        }))
      }
    } catch (error) {
      set({ error: '更新状态失败' })
      console.error('Failed to toggle backlog:', error)
    }
  },

  addToTodo: async (id, date) => {
    set({ isLoading: true, error: null })
    try {
      const newTodo = await backlogRepository.addToTodo(id, date)
      set({ isLoading: false })
      return newTodo
    } catch (error) {
      set({ error: '添加到待办失败', isLoading: false })
      console.error('Failed to add to todo:', error)
      throw error
    }
  },

  createFromTodos: async (todos) => {
    set({ isLoading: true, error: null })
    try {
      const newBacklogItems = await backlogRepository.bulkCreateFromTodos(todos)
      set(state => ({ 
        backlogItems: [...newBacklogItems, ...state.backlogItems],
        isLoading: false 
      }))
      return newBacklogItems
    } catch (error) {
      set({ error: '移动到积压失败', isLoading: false })
      console.error('Failed to create from todos:', error)
      throw error
    }
  }
}))

