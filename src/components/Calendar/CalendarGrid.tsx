import { format, isSameMonth, isToday } from 'date-fns'
import type { Deadline, Todo } from '../../db/types'
import { getMonthDays, formatDateKey, WEEKDAY_HEADERS } from '../../utils/dateUtils'

interface CalendarGridProps {
  currentMonth: Date
  selectedDate: string | null
  deadlines: Deadline[]
  todos: Todo[]
  onDateClick: (date: string) => void
}

export default function CalendarGrid({ 
  currentMonth, 
  selectedDate, 
  deadlines, 
  todos,
  onDateClick 
}: CalendarGridProps) {
  const days = getMonthDays(currentMonth)

  const getDeadlinesForDate = (date: Date) => {
    const dateKey = formatDateKey(date)
    return deadlines.filter(d => d.date === dateKey)
  }

  const getTodosForDate = (date: Date) => {
    const dateKey = formatDateKey(date)
    return todos.filter(t => t.date === dateKey)
  }

  return (
    <div>
      {/* Weekday Headers */}
      <div className="grid grid-cols-7 mb-2">
        {WEEKDAY_HEADERS.map((day) => (
          <div 
            key={day} 
            className="text-center text-sm font-medium text-slate-500 py-2"
          >
            {day}
          </div>
        ))}
      </div>

      {/* Calendar Grid */}
      <div className="grid grid-cols-7 gap-1">
        {days.map((day, index) => {
          const dateKey = formatDateKey(day)
          const dayDeadlines = getDeadlinesForDate(day)
          const dayTodos = getTodosForDate(day)
          const isCurrentMonth = isSameMonth(day, currentMonth)
          const isSelected = selectedDate === dateKey
          const isTodayDate = isToday(day)
          const hasDeadlines = dayDeadlines.length > 0
          const hasTodos = dayTodos.length > 0
          const uncompletedDeadlines = dayDeadlines.filter(d => !d.completed).length
          const uncompletedTodos = dayTodos.filter(t => !t.completed).length

          return (
            <button
              key={index}
              onClick={() => onDateClick(dateKey)}
              className={`
                relative aspect-square p-1 rounded-xl transition-all duration-200
                ${isCurrentMonth 
                  ? 'hover:bg-primary-50' 
                  : 'text-slate-300 hover:bg-slate-50'
                }
                ${isSelected 
                  ? 'bg-primary-100 ring-2 ring-primary-500' 
                  : ''
                }
                ${isTodayDate && !isSelected 
                  ? 'bg-primary-50' 
                  : ''
                }
              `}
            >
              <div className="flex flex-col items-center justify-center h-full">
                <span className={`
                  text-sm font-medium
                  ${isTodayDate 
                    ? 'bg-primary-600 text-white w-7 h-7 rounded-full flex items-center justify-center' 
                    : ''
                  }
                  ${isSelected && !isTodayDate 
                    ? 'text-primary-700' 
                    : ''
                  }
                  ${!isCurrentMonth 
                    ? 'text-slate-300' 
                    : 'text-slate-700'
                  }
                `}>
                  {format(day, 'd')}
                </span>

                {/* Event Indicators */}
                {(hasDeadlines || hasTodos) && (
                  <div className="flex gap-1 mt-1 items-center">
                    {/* Deadline indicator */}
                    {hasDeadlines && (
                      <span
                        className={`
                          w-2 h-2 rounded-full
                          ${uncompletedDeadlines > 0 
                            ? 'bg-rose-500' 
                            : 'bg-slate-300'
                          }
                        `}
                        title={`${dayDeadlines.length} 个截止日期`}
                      />
                    )}
                    {/* Todo indicator */}
                    {hasTodos && (
                      <span
                        className={`
                          w-2 h-2 rounded-full
                          ${uncompletedTodos > 0 
                            ? 'bg-primary-500' 
                            : 'bg-slate-300'
                          }
                        `}
                        title={`${dayTodos.length} 个待办`}
                      />
                    )}
                  </div>
                )}
              </div>
            </button>
          )
        })}
      </div>
    </div>
  )
}

