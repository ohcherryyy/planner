import { subDays } from 'date-fns'
import { todoRepository } from '../db/repositories/todoRepository'
import { backlogRepository } from '../db/repositories/backlogRepository'
import { getTodayKey, formatDateKey, parseDateKey } from './dateUtils'

const LAST_MIGRATION_DATE_KEY = 'planner_last_migration_date'

/**
 * 检查并迁移前一天未完成的任务到积压列表
 * 只在每天首次启动时执行一次
 */
export async function autoMigrateUnfinishedTasks(): Promise<number> {
  try {
    const today = getTodayKey()
    const yesterday = formatDateKey(subDays(parseDateKey(today), 1))
    
    // 先检查前一天是否有未完成的任务
    const unfinishedTodos = await todoRepository.getByDate(yesterday)
    const uncompletedTodos = unfinishedTodos.filter(todo => !todo.completed)
    
    if (uncompletedTodos.length === 0) {
      // 没有未完成的任务，记录今天已检查，避免重复查询
      const lastMigrationDate = localStorage.getItem(LAST_MIGRATION_DATE_KEY)
      if (lastMigrationDate !== today) {
        localStorage.setItem(LAST_MIGRATION_DATE_KEY, today)
      }
      return 0
    }
    
    // 检查 backlog 中是否已经有相同来源日期的任务，避免重复迁移
    const existingBacklog = await backlogRepository.getAll()
    const existingSourceDates = new Set(
      existingBacklog
        .filter(b => b.sourceDate === yesterday)
        .map(b => b.title.toLowerCase().trim())
    )
    
    // 过滤掉已经在 backlog 中的任务（通过标题和来源日期判断）
    const todosToMigrate = uncompletedTodos.filter(todo => {
      const todoKey = todo.title.toLowerCase().trim()
      return !existingSourceDates.has(todoKey)
    })
    
    if (todosToMigrate.length === 0) {
      // 所有任务都已经在 backlog 中了，记录今天已检查
      const lastMigrationDate = localStorage.getItem(LAST_MIGRATION_DATE_KEY)
      if (lastMigrationDate !== today) {
        localStorage.setItem(LAST_MIGRATION_DATE_KEY, today)
      }
      return 0
    }
    
    // 检查今天是否已经执行过迁移
    const lastMigrationDate = localStorage.getItem(LAST_MIGRATION_DATE_KEY)
    if (lastMigrationDate === today && todosToMigrate.length < uncompletedTodos.length) {
      // 今天已经执行过迁移，但检测到有新任务（可能是测试数据）
      console.log(`检测到昨天有 ${todosToMigrate.length} 个新的未完成任务，将迁移到积压`)
    }
    
    // 将未完成的任务移动到积压
    await backlogRepository.bulkCreateFromTodos(todosToMigrate)
    
    // 删除原日期的这些任务
    const todoIds = todosToMigrate.map(t => t.id)
    await Promise.all(todoIds.map(id => todoRepository.delete(id)))
    
    // 记录今天已执行迁移
    localStorage.setItem(LAST_MIGRATION_DATE_KEY, today)
    
    console.log(`自动迁移了 ${todosToMigrate.length} 个未完成任务到积压列表`)
    return todosToMigrate.length
  } catch (error) {
    console.error('自动迁移未完成任务失败:', error)
    return 0
  }
}

