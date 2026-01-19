import { useState, useEffect } from 'react'
import { format, addDays, subDays } from 'date-fns'
import { zhCN } from 'date-fns/locale'
import { 
  PlusIcon, 
  ChevronLeftIcon, 
  ChevronRightIcon,
  CalendarIcon
} from '@heroicons/react/24/outline'
import { useTodoStore } from '../stores/todoStore'
import TodoList from '../components/Todo/TodoList'
import TodoForm from '../components/Todo/TodoForm'

export default function TodosPage() {
  const [selectedDate, setSelectedDate] = useState(format(new Date(), 'yyyy-MM-dd'))
  const [showForm, setShowForm] = useState(false)
  const { todos, loadTodos } = useTodoStore()

  useEffect(() => {
    loadTodos(selectedDate)
  }, [selectedDate, loadTodos])

  const todayTodos = todos.filter(t => t.date === selectedDate)
  const completedCount = todayTodos.filter(t => t.completed).length

  const goToPrevDay = () => {
    setSelectedDate(format(subDays(new Date(selectedDate), 1), 'yyyy-MM-dd'))
  }

  const goToNextDay = () => {
    setSelectedDate(format(addDays(new Date(selectedDate), 1), 'yyyy-MM-dd'))
  }

  const goToToday = () => {
    setSelectedDate(format(new Date(), 'yyyy-MM-dd'))
  }

  const isToday = selectedDate === format(new Date(), 'yyyy-MM-dd')

  return (
    <div className="max-w-3xl mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">每日待办</h1>
          <p className="text-slate-500 text-sm mt-1">
            管理你的日常任务
          </p>
        </div>
        <button
          onClick={() => setShowForm(true)}
          className="btn btn-primary flex items-center gap-2"
        >
          <PlusIcon className="w-5 h-5" />
          添加任务
        </button>
      </div>

      {/* Date Selector */}
      <div className="card mb-6">
        <div className="flex items-center justify-between">
          <button
            onClick={goToPrevDay}
            className="p-2 hover:bg-slate-100 rounded-lg transition-colors"
          >
            <ChevronLeftIcon className="w-5 h-5 text-slate-600" />
          </button>
          
          <div className="text-center">
            <div className="flex items-center gap-2 justify-center">
              <CalendarIcon className="w-5 h-5 text-slate-400" />
              <span className="text-lg font-semibold text-slate-900">
                {format(new Date(selectedDate), 'yyyy年M月d日 EEEE', { locale: zhCN })}
              </span>
            </div>
            {!isToday && (
              <button
                onClick={goToToday}
                className="text-sm text-primary-600 hover:text-primary-700 mt-1"
              >
                返回今天
              </button>
            )}
          </div>
          
          <button
            onClick={goToNextDay}
            className="p-2 hover:bg-slate-100 rounded-lg transition-colors"
          >
            <ChevronRightIcon className="w-5 h-5 text-slate-600" />
          </button>
        </div>
      </div>

      {/* Stats */}
      <div className="flex items-center gap-4 mb-6">
        <div className="flex-1 bg-white rounded-xl p-4 border border-slate-200">
          <p className="text-sm text-slate-500">总任务</p>
          <p className="text-2xl font-bold text-slate-900">{todayTodos.length}</p>
        </div>
        <div className="flex-1 bg-white rounded-xl p-4 border border-slate-200">
          <p className="text-sm text-slate-500">已完成</p>
          <p className="text-2xl font-bold text-emerald-600">{completedCount}</p>
        </div>
        <div className="flex-1 bg-white rounded-xl p-4 border border-slate-200">
          <p className="text-sm text-slate-500">进度</p>
          <p className="text-2xl font-bold text-primary-600">
            {todayTodos.length > 0 ? Math.round((completedCount / todayTodos.length) * 100) : 0}%
          </p>
        </div>
      </div>

      {/* Todo List */}
      <TodoList todos={todayTodos} date={selectedDate} />

      {/* Add Todo Form Modal */}
      {showForm && (
        <TodoForm 
          date={selectedDate}
          onClose={() => setShowForm(false)} 
        />
      )}
    </div>
  )
}

