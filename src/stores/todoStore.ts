import { create } from 'zustand'
import type { Todo, CreateTodo, UpdateTodo } from '../db/types'
import { todoRepository } from '../db/repositories/todoRepository'
import { getTodayKey } from '../utils/dateUtils'

interface TodoState {
  todos: Todo[]
  selectedDate: string
  isLoading: boolean
  error: string | null
  
  // Actions
  loadTodos: (date: string) => Promise<void>
  addTodo: (data: Omit<CreateTodo, 'date' | 'order'>) => Promise<void>
  updateTodo: (id: string, data: UpdateTodo) => Promise<void>
  deleteTodo: (id: string) => Promise<void>
  toggleComplete: (id: string) => Promise<void>
  setSelectedDate: (date: string) => void
  reorderTodos: (updates: { id: string; order: number }[]) => Promise<void>
  moveToDate: (id: string, newDate: string) => Promise<void>
}

export const useTodoStore = create<TodoState>((set, get) => ({
  todos: [],
  selectedDate: getTodayKey(),
  isLoading: false,
  error: null,

  loadTodos: async (date: string) => {
    set({ isLoading: true, error: null })
    try {
      const todos = await todoRepository.getByDate(date)
      set({ todos, selectedDate: date, isLoading: false })
    } catch (error) {
      set({ error: '加载待办事项失败', isLoading: false })
      console.error('Failed to load todos:', error)
    }
  },

  addTodo: async (data) => {
    const { selectedDate, todos } = get()
    set({ isLoading: true, error: null })
    try {
      const maxOrder = todos.reduce((max, t) => Math.max(max, t.order), 0)
      const newTodo = await todoRepository.create({
        ...data,
        date: selectedDate,
        order: maxOrder + 1
      })
      set(state => ({ 
        todos: [...state.todos, newTodo],
        isLoading: false 
      }))
    } catch (error) {
      set({ error: '添加待办事项失败', isLoading: false })
      console.error('Failed to add todo:', error)
    }
  },

  updateTodo: async (id, data) => {
    set({ isLoading: true, error: null })
    try {
      const updated = await todoRepository.update(id, data)
      if (updated) {
        set(state => ({
          todos: state.todos.map(t => t.id === id ? updated : t),
          isLoading: false
        }))
      }
    } catch (error) {
      set({ error: '更新待办事项失败', isLoading: false })
      console.error('Failed to update todo:', error)
    }
  },

  deleteTodo: async (id) => {
    set({ isLoading: true, error: null })
    try {
      await todoRepository.delete(id)
      set(state => ({
        todos: state.todos.filter(t => t.id !== id),
        isLoading: false
      }))
    } catch (error) {
      set({ error: '删除待办事项失败', isLoading: false })
      console.error('Failed to delete todo:', error)
    }
  },

  toggleComplete: async (id) => {
    try {
      const updated = await todoRepository.toggleComplete(id)
      if (updated) {
        set(state => ({
          todos: state.todos.map(t => t.id === id ? updated : t)
        }))
      }
    } catch (error) {
      set({ error: '更新待办状态失败' })
      console.error('Failed to toggle todo:', error)
    }
  },

  setSelectedDate: (date) => {
    set({ selectedDate: date })
    get().loadTodos(date)
  },

  reorderTodos: async (updates) => {
    try {
      await todoRepository.bulkUpdateOrders(updates)
      set(state => ({
        todos: state.todos.map(t => {
          const update = updates.find(u => u.id === t.id)
          return update ? { ...t, order: update.order } : t
        }).sort((a, b) => a.order - b.order)
      }))
    } catch (error) {
      set({ error: '排序失败' })
      console.error('Failed to reorder todos:', error)
    }
  },

  moveToDate: async (id, newDate) => {
    try {
      await todoRepository.moveToDate(id, newDate)
      // Remove from current list
      set(state => ({
        todos: state.todos.filter(t => t.id !== id)
      }))
    } catch (error) {
      set({ error: '移动待办失败' })
      console.error('Failed to move todo:', error)
    }
  }
}))

