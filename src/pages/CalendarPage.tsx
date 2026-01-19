import { useState, useEffect } from 'react'
import { format, startOfMonth, endOfMonth, addMonths, subMonths } from 'date-fns'
import { zhCN } from 'date-fns/locale'
import { 
  PlusIcon, 
  ChevronLeftIcon, 
  ChevronRightIcon,
  InboxStackIcon,
  XMarkIcon
} from '@heroicons/react/24/outline'
import { useTodoStore } from '../stores/todoStore'
import { useDeadlineStore } from '../stores/deadlineStore'
import { useBacklogStore } from '../stores/backlogStore'
import CalendarGrid from '../components/Calendar/CalendarGrid'
import DeadlineForm from '../components/Calendar/DeadlineForm'
import TodoForm from '../components/Todo/TodoForm'
import DaySidebar from '../components/Calendar/DaySidebar'
import BacklogSidebar from '../components/Calendar/BacklogSidebar'
import { getTodayKey } from '../utils/dateUtils'

export default function CalendarPage() {
  const [currentMonth, setCurrentMonth] = useState(new Date())
  const [selectedDate, setSelectedDate] = useState<string>(getTodayKey())
  const [showDeadlineForm, setShowDeadlineForm] = useState(false)
  const [showTodoForm, setShowTodoForm] = useState(false)
  const [showBacklog, setShowBacklog] = useState(false)
  
  const { todos, loadTodos } = useTodoStore()
  const { deadlines, loadDeadlines } = useDeadlineStore()
  const { backlogItems, loadBacklog } = useBacklogStore()

  // Load deadlines for current month
  useEffect(() => {
    const start = format(startOfMonth(currentMonth), 'yyyy-MM-dd')
    const end = format(endOfMonth(currentMonth), 'yyyy-MM-dd')
    loadDeadlines(start, end)
  }, [currentMonth, loadDeadlines])

  // Load todos for selected date
  useEffect(() => {
    if (selectedDate) {
      loadTodos(selectedDate)
    }
  }, [selectedDate, loadTodos])

  // Load backlog
  useEffect(() => {
    loadBacklog()
  }, [loadBacklog])

  const goToPrevMonth = () => {
    setCurrentMonth(subMonths(currentMonth, 1))
  }

  const goToNextMonth = () => {
    setCurrentMonth(addMonths(currentMonth, 1))
  }

  const goToToday = () => {
    setCurrentMonth(new Date())
    setSelectedDate(getTodayKey())
  }

  const handleDateClick = (date: string) => {
    setSelectedDate(date)
  }

  // Get data for selected date
  const selectedDateTodos = todos.filter(t => t.date === selectedDate)
  const selectedDateDeadlines = deadlines.filter(d => d.date === selectedDate)
  const pendingBacklog = backlogItems.filter(b => !b.completed)

  return (
    <div className="h-screen flex">
      {/* Main Calendar Area */}
      <div className="flex-1 p-6 overflow-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-4">
            <button
              onClick={goToPrevMonth}
              className="p-2 hover:bg-slate-100 rounded-lg transition-colors"
            >
              <ChevronLeftIcon className="w-5 h-5 text-slate-600" />
            </button>
            
            <div className="text-center">
              <h1 className="text-2xl font-bold text-slate-900">
                {format(currentMonth, 'yyyy年M月', { locale: zhCN })}
              </h1>
            </div>
            
            <button
              onClick={goToNextMonth}
              className="p-2 hover:bg-slate-100 rounded-lg transition-colors"
            >
              <ChevronRightIcon className="w-5 h-5 text-slate-600" />
            </button>

            <button
              onClick={goToToday}
              className="px-3 py-1.5 text-sm text-primary-600 hover:bg-primary-50 rounded-lg transition-colors"
            >
              今天
            </button>
          </div>

          {/* Backlog Toggle */}
          <button
            onClick={() => setShowBacklog(!showBacklog)}
            className={`
              relative p-2.5 rounded-xl transition-all
              ${showBacklog 
                ? 'bg-violet-100 text-violet-700' 
                : 'hover:bg-slate-100 text-slate-600'
              }
            `}
            title="积压任务"
          >
            <InboxStackIcon className="w-6 h-6" />
            {pendingBacklog.length > 0 && (
              <span className="absolute -top-1 -right-1 w-5 h-5 bg-violet-500 text-white text-xs rounded-full flex items-center justify-center">
                {pendingBacklog.length > 9 ? '9+' : pendingBacklog.length}
              </span>
            )}
          </button>
        </div>

        {/* Calendar Grid */}
        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6">
          <CalendarGrid 
            currentMonth={currentMonth}
            selectedDate={selectedDate}
            deadlines={deadlines}
            todos={todos}
            onDateClick={handleDateClick}
          />
        </div>
      </div>

      {/* Right Sidebar - Day Details */}
      <DaySidebar
        selectedDate={selectedDate}
        todos={selectedDateTodos}
        deadlines={selectedDateDeadlines}
        onAddTodo={() => setShowTodoForm(true)}
        onAddDeadline={() => setShowDeadlineForm(true)}
      />

      {/* Backlog Sidebar */}
      {showBacklog && (
        <BacklogSidebar
          items={pendingBacklog}
          selectedDate={selectedDate}
          onClose={() => setShowBacklog(false)}
        />
      )}

      {/* Forms */}
      {showDeadlineForm && (
        <DeadlineForm 
          initialDate={selectedDate}
          onClose={() => setShowDeadlineForm(false)} 
        />
      )}

      {showTodoForm && (
        <TodoForm 
          date={selectedDate}
          onClose={() => setShowTodoForm(false)} 
        />
      )}
    </div>
  )
}
