import { 
  format, 
  startOfMonth, 
  endOfMonth, 
  startOfWeek, 
  endOfWeek,
  addDays,
  subDays,
  addMonths,
  subMonths,
  isSameDay,
  isSameMonth,
  isToday,
  isBefore,
  isAfter,
  differenceInDays,
  parseISO
} from 'date-fns'
import { zhCN } from 'date-fns/locale'

// Format date as YYYY-MM-DD
export function formatDateKey(date: Date): string {
  return format(date, 'yyyy-MM-dd')
}

// Get today's date as YYYY-MM-DD
export function getTodayKey(): string {
  return formatDateKey(new Date())
}

// Parse date string to Date object
export function parseDateKey(dateKey: string): Date {
  return parseISO(dateKey)
}

// Format date for display
export function formatDisplayDate(date: Date | string, formatStr: string = 'yyyy年M月d日'): string {
  const dateObj = typeof date === 'string' ? parseISO(date) : date
  return format(dateObj, formatStr, { locale: zhCN })
}

// Format date with weekday
export function formatWithWeekday(date: Date | string): string {
  const dateObj = typeof date === 'string' ? parseISO(date) : date
  return format(dateObj, 'yyyy年M月d日 EEEE', { locale: zhCN })
}

// Get short weekday name
export function getShortWeekday(date: Date | string): string {
  const dateObj = typeof date === 'string' ? parseISO(date) : date
  return format(dateObj, 'EEE', { locale: zhCN })
}

// Get all days in a month (for calendar)
export function getMonthDays(date: Date): Date[] {
  const start = startOfWeek(startOfMonth(date), { weekStartsOn: 0 })
  const end = endOfWeek(endOfMonth(date), { weekStartsOn: 0 })
  
  const days: Date[] = []
  let current = start
  
  while (current <= end) {
    days.push(current)
    current = addDays(current, 1)
  }
  
  return days
}

// Get month range as date keys
export function getMonthRange(date: Date): { start: string; end: string } {
  return {
    start: formatDateKey(startOfMonth(date)),
    end: formatDateKey(endOfMonth(date))
  }
}

// Check if date is in current month
export function isCurrentMonth(date: Date | string, currentMonth: Date): boolean {
  const dateObj = typeof date === 'string' ? parseISO(date) : date
  return isSameMonth(dateObj, currentMonth)
}

// Check if date is today
export function isTodayDate(date: Date | string): boolean {
  const dateObj = typeof date === 'string' ? parseISO(date) : date
  return isToday(dateObj)
}

// Check if date is in the past
export function isPastDate(date: Date | string): boolean {
  const dateObj = typeof date === 'string' ? parseISO(date) : date
  const today = new Date()
  today.setHours(0, 0, 0, 0)
  return isBefore(dateObj, today)
}

// Check if date is in the future
export function isFutureDate(date: Date | string): boolean {
  const dateObj = typeof date === 'string' ? parseISO(date) : date
  const today = new Date()
  today.setHours(0, 0, 0, 0)
  return isAfter(dateObj, today)
}

// Get days difference
export function getDaysDifference(date1: Date | string, date2: Date | string): number {
  const d1 = typeof date1 === 'string' ? parseISO(date1) : date1
  const d2 = typeof date2 === 'string' ? parseISO(date2) : date2
  return differenceInDays(d1, d2)
}

// Get relative day description
export function getRelativeDay(date: Date | string): string {
  const days = getDaysDifference(
    typeof date === 'string' ? parseISO(date) : date,
    new Date()
  )
  
  if (days === 0) return '今天'
  if (days === 1) return '明天'
  if (days === -1) return '昨天'
  if (days > 0 && days <= 7) return `${days}天后`
  if (days < 0 && days >= -7) return `${Math.abs(days)}天前`
  
  return formatDisplayDate(date, 'M月d日')
}

// Navigate dates
export function goToNextDay(date: Date | string): Date {
  const dateObj = typeof date === 'string' ? parseISO(date) : date
  return addDays(dateObj, 1)
}

export function goToPrevDay(date: Date | string): Date {
  const dateObj = typeof date === 'string' ? parseISO(date) : date
  return subDays(dateObj, 1)
}

export function goToNextMonth(date: Date): Date {
  return addMonths(date, 1)
}

export function goToPrevMonth(date: Date): Date {
  return subMonths(date, 1)
}

// Get date for cleanup threshold
export function getCleanupThresholdDate(retentionMonths: number): string {
  const threshold = subMonths(startOfMonth(new Date()), retentionMonths)
  return formatDateKey(threshold)
}

// Weekday headers for calendar
export const WEEKDAY_HEADERS = ['日', '一', '二', '三', '四', '五', '六']

