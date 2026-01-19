import { format, isToday, parseISO } from 'date-fns'
import { zhCN } from 'date-fns/locale'
import { 
  PlusIcon, 
  CheckCircleIcon,
  ClockIcon,
  FlagIcon,
  TrashIcon,
  PencilIcon
} from '@heroicons/react/24/outline'
import { CheckCircleIcon as CheckCircleSolidIcon } from '@heroicons/react/24/solid'
import { Todo, Deadline } from '../../db/types'
import { useTodoStore } from '../../stores/todoStore'
import { useDeadlineStore } from '../../stores/deadlineStore'

interface DaySidebarProps {
  selectedDate: string
  todos: Todo[]
  deadlines: Deadline[]
  onAddTodo: () => void
  onAddDeadline: () => void
}

const priorityColors = {
  low: 'bg-slate-100 text-slate-600',
  medium: 'bg-amber-100 text-amber-700',
  high: 'bg-rose-100 text-rose-700'
}

const priorityLabels = {
  low: '低',
  medium: '中',
  high: '高'
}

export default function DaySidebar({ 
  selectedDate, 
  todos, 
  deadlines, 
  onAddTodo, 
  onAddDeadline 
}: DaySidebarProps) {
  const { toggleComplete: toggleTodo, deleteTodo } = useTodoStore()
  const { toggleComplete: toggleDeadline, deleteDeadline } = useDeadlineStore()

  const date = parseISO(selectedDate)
  const isSelectedToday = isToday(date)

  const completedTodos = todos.filter(t => t.completed).length
  const completedDeadlines = deadlines.filter(d => d.completed).length

  return (
    <div className="w-80 bg-white border-l border-slate-200 flex flex-col h-screen">
      {/* Header */}
      <div className="p-6 border-b border-slate-200 bg-gradient-to-r from-primary-50 to-accent-50">
        <div className="flex items-center gap-3">
          <div className={`
            w-12 h-12 rounded-xl flex items-center justify-center
            ${isSelectedToday 
              ? 'bg-gradient-to-br from-primary-500 to-accent-500 text-white' 
              : 'bg-white shadow-sm border border-slate-200 text-slate-700'
            }
          `}>
            <span className="text-lg font-bold">{format(date, 'd')}</span>
          </div>
          <div>
            <h2 className="font-semibold text-slate-900">
              {isSelectedToday ? '今日' : format(date, 'M月d日', { locale: zhCN })}
            </h2>
            <p className="text-sm text-slate-500">
              {format(date, 'EEEE', { locale: zhCN })}
            </p>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="flex gap-4 mt-4">
          <div className="flex-1 bg-white/80 rounded-lg px-3 py-2">
            <div className="text-xs text-slate-500">待办</div>
            <div className="font-semibold text-slate-900">
              {completedTodos}/{todos.length}
            </div>
          </div>
          <div className="flex-1 bg-white/80 rounded-lg px-3 py-2">
            <div className="text-xs text-slate-500">截止</div>
            <div className="font-semibold text-slate-900">
              {completedDeadlines}/{deadlines.length}
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-auto p-4 space-y-6">
        {/* Deadlines Section */}
        <section>
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-medium text-slate-900 flex items-center gap-2">
              <ClockIcon className="w-4 h-4 text-rose-500" />
              截止日期
            </h3>
            <button 
              onClick={onAddDeadline}
              className="p-1 hover:bg-slate-100 rounded text-slate-500 hover:text-slate-700"
            >
              <PlusIcon className="w-4 h-4" />
            </button>
          </div>

          {deadlines.length === 0 ? (
            <p className="text-sm text-slate-400 text-center py-4">
              暂无截止日期
            </p>
          ) : (
            <div className="space-y-2">
              {deadlines.map(deadline => (
                <div 
                  key={deadline.id}
                  className={`
                    group p-3 rounded-xl border transition-all
                    ${deadline.completed 
                      ? 'bg-slate-50 border-slate-200' 
                      : 'bg-white border-slate-200 hover:border-rose-200 hover:shadow-sm'
                    }
                  `}
                >
                  <div className="flex items-start gap-2">
                    <button
                      onClick={() => toggleDeadline(deadline.id)}
                      className="mt-0.5 flex-shrink-0"
                    >
                      {deadline.completed ? (
                        <CheckCircleSolidIcon className="w-5 h-5 text-green-500" />
                      ) : (
                        <CheckCircleIcon className="w-5 h-5 text-slate-300 hover:text-green-500" />
                      )}
                    </button>
                    <div className="flex-1 min-w-0">
                      <p className={`text-sm font-medium ${deadline.completed ? 'text-slate-400 line-through' : 'text-slate-900'}`}>
                        {deadline.title}
                      </p>
                      {deadline.time && (
                        <p className="text-xs text-slate-500 mt-0.5">
                          {deadline.time}
                        </p>
                      )}
                      <div className="flex items-center gap-2 mt-1">
                        <span className={`text-xs px-1.5 py-0.5 rounded ${priorityColors[deadline.priority]}`}>
                          {priorityLabels[deadline.priority]}
                        </span>
                        {deadline.type && (
                          <span className="text-xs text-slate-400">
                            {deadline.type}
                          </span>
                        )}
                      </div>
                    </div>
                    <button
                      onClick={() => deleteDeadline(deadline.id)}
                      className="opacity-0 group-hover:opacity-100 p-1 hover:bg-slate-100 rounded text-slate-400 hover:text-rose-500 transition-all"
                    >
                      <TrashIcon className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* Todos Section */}
        <section>
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-medium text-slate-900 flex items-center gap-2">
              <CheckCircleIcon className="w-4 h-4 text-primary-500" />
              待办事项
            </h3>
            <button 
              onClick={onAddTodo}
              className="p-1 hover:bg-slate-100 rounded text-slate-500 hover:text-slate-700"
            >
              <PlusIcon className="w-4 h-4" />
            </button>
          </div>

          {todos.length === 0 ? (
            <p className="text-sm text-slate-400 text-center py-4">
              暂无待办事项
            </p>
          ) : (
            <div className="space-y-2">
              {todos.map(todo => (
                <div 
                  key={todo.id}
                  className={`
                    group p-3 rounded-xl border transition-all
                    ${todo.completed 
                      ? 'bg-slate-50 border-slate-200' 
                      : 'bg-white border-slate-200 hover:border-primary-200 hover:shadow-sm'
                    }
                  `}
                >
                  <div className="flex items-start gap-2">
                    <button
                      onClick={() => toggleTodo(todo.id)}
                      className="mt-0.5 flex-shrink-0"
                    >
                      {todo.completed ? (
                        <CheckCircleSolidIcon className="w-5 h-5 text-green-500" />
                      ) : (
                        <CheckCircleIcon className="w-5 h-5 text-slate-300 hover:text-green-500" />
                      )}
                    </button>
                    <div className="flex-1 min-w-0">
                      <p className={`text-sm font-medium ${todo.completed ? 'text-slate-400 line-through' : 'text-slate-900'}`}>
                        {todo.title}
                      </p>
                      {todo.description && (
                        <p className="text-xs text-slate-500 mt-0.5 line-clamp-2">
                          {todo.description}
                        </p>
                      )}
                      <div className="flex items-center gap-2 mt-1">
                        <span className={`text-xs px-1.5 py-0.5 rounded ${priorityColors[todo.priority]}`}>
                          {priorityLabels[todo.priority]}
                        </span>
                        {todo.tags && todo.tags.length > 0 && (
                          <span className="text-xs text-slate-400">
                            {todo.tags.slice(0, 2).join(', ')}
                          </span>
                        )}
                      </div>
                    </div>
                    <button
                      onClick={() => deleteTodo(todo.id)}
                      className="opacity-0 group-hover:opacity-100 p-1 hover:bg-slate-100 rounded text-slate-400 hover:text-rose-500 transition-all"
                    >
                      <TrashIcon className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>

      {/* Quick Add Button */}
      <div className="p-4 border-t border-slate-200 bg-slate-50">
        <button
          onClick={onAddTodo}
          className="w-full flex items-center justify-center gap-2 py-2.5 px-4 bg-gradient-to-r from-primary-500 to-primary-600 text-white rounded-xl hover:from-primary-600 hover:to-primary-700 transition-all shadow-sm"
        >
          <PlusIcon className="w-5 h-5" />
          添加待办
        </button>
      </div>
    </div>
  )
}

