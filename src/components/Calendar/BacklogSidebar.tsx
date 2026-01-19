import { useState } from 'react'
import { format, parseISO } from 'date-fns'
import { zhCN } from 'date-fns/locale'
import { 
  XMarkIcon,
  PlusIcon,
  ArrowRightIcon,
  FlagIcon,
  TrashIcon
} from '@heroicons/react/24/outline'
import { Backlog } from '../../db/types'
import { useBacklogStore } from '../../stores/backlogStore'
import { useTodoStore } from '../../stores/todoStore'

interface BacklogSidebarProps {
  items: Backlog[]
  selectedDate: string
  onClose: () => void
}

const priorityColors = {
  low: 'bg-slate-100 text-slate-600 border-slate-200',
  medium: 'bg-amber-50 text-amber-700 border-amber-200',
  high: 'bg-rose-50 text-rose-700 border-rose-200'
}

const priorityLabels = {
  low: '低',
  medium: '中',
  high: '高'
}

export default function BacklogSidebar({ items, selectedDate, onClose }: BacklogSidebarProps) {
  const { deleteBacklog, addBacklog } = useBacklogStore()
  const { addTodo, loadTodos } = useTodoStore()
  const [showAddForm, setShowAddForm] = useState(false)
  const [newTitle, setNewTitle] = useState('')
  const [newPriority, setNewPriority] = useState<'low' | 'medium' | 'high'>('medium')

  const date = parseISO(selectedDate)

  const handleAddToDay = async (item: Backlog) => {
    // Add to todos for selected date
    await addTodo({
      title: item.title,
      description: item.description,
      priority: item.priority,
      completed: false,
      date: selectedDate,
      tags: item.tags
    })
    
    // Remove from backlog
    await deleteBacklog(item.id)
    
    // Reload todos
    await loadTodos(selectedDate)
  }

  const handleAddBacklogItem = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!newTitle.trim()) return

    await addBacklog({
      title: newTitle.trim(),
      description: '',
      priority: newPriority,
      tags: [],
      completed: false
    })

    setNewTitle('')
    setNewPriority('medium')
    setShowAddForm(false)
  }

  return (
    <div className="fixed inset-y-0 right-80 w-80 bg-white border-l border-slate-200 shadow-xl flex flex-col z-20">
      {/* Header */}
      <div className="p-6 border-b border-slate-200 bg-gradient-to-r from-violet-50 to-purple-50">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="font-semibold text-slate-900 flex items-center gap-2">
              <span className="text-violet-600">📥</span>
              积压任务
            </h2>
            <p className="text-sm text-slate-500 mt-0.5">
              {items.length} 个待处理
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-white/60 rounded-lg text-slate-500 hover:text-slate-700 transition-colors"
          >
            <XMarkIcon className="w-5 h-5" />
          </button>
        </div>

        {/* Selected Date Indicator */}
        <div className="mt-4 p-3 bg-white/80 rounded-xl">
          <p className="text-xs text-slate-500">点击添加到</p>
          <p className="font-medium text-violet-700">
            {format(date, 'M月d日 EEEE', { locale: zhCN })}
          </p>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-auto p-4">
        {/* Add Form */}
        {showAddForm ? (
          <form onSubmit={handleAddBacklogItem} className="mb-4 p-4 bg-slate-50 rounded-xl">
            <input
              type="text"
              value={newTitle}
              onChange={(e) => setNewTitle(e.target.value)}
              placeholder="任务标题..."
              className="w-full px-3 py-2 bg-white border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-violet-500 focus:border-transparent"
              autoFocus
            />
            <div className="flex items-center gap-2 mt-3">
              <select
                value={newPriority}
                onChange={(e) => setNewPriority(e.target.value as 'low' | 'medium' | 'high')}
                className="flex-1 px-3 py-2 bg-white border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-violet-500"
              >
                <option value="low">低优先级</option>
                <option value="medium">中优先级</option>
                <option value="high">高优先级</option>
              </select>
            </div>
            <div className="flex gap-2 mt-3">
              <button
                type="button"
                onClick={() => setShowAddForm(false)}
                className="flex-1 px-3 py-2 text-sm text-slate-600 hover:bg-slate-100 rounded-lg transition-colors"
              >
                取消
              </button>
              <button
                type="submit"
                className="flex-1 px-3 py-2 bg-violet-500 text-white text-sm rounded-lg hover:bg-violet-600 transition-colors"
              >
                添加
              </button>
            </div>
          </form>
        ) : (
          <button
            onClick={() => setShowAddForm(true)}
            className="w-full mb-4 p-3 border-2 border-dashed border-slate-200 rounded-xl text-slate-500 hover:border-violet-300 hover:text-violet-600 hover:bg-violet-50 transition-all flex items-center justify-center gap-2"
          >
            <PlusIcon className="w-5 h-5" />
            添加积压任务
          </button>
        )}

        {/* Backlog Items */}
        {items.length === 0 ? (
          <div className="text-center py-12">
            <div className="text-4xl mb-3">🎉</div>
            <p className="text-sm text-slate-500">
              没有积压任务了
            </p>
          </div>
        ) : (
          <div className="space-y-2">
            {items.map(item => (
              <div 
                key={item.id}
                className={`
                  group p-4 rounded-xl border transition-all cursor-pointer
                  ${priorityColors[item.priority]}
                  hover:shadow-md
                `}
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-slate-900 text-sm">
                      {item.title}
                    </p>
                    {item.description && (
                      <p className="text-xs text-slate-500 mt-1 line-clamp-2">
                        {item.description}
                      </p>
                    )}
                    <div className="flex items-center gap-2 mt-2">
                      <span className="text-xs flex items-center gap-1">
                        <FlagIcon className="w-3 h-3" />
                        {priorityLabels[item.priority]}
                      </span>
                      {item.tags && item.tags.length > 0 && (
                        <span className="text-xs text-slate-400">
                          {item.tags.slice(0, 2).join(', ')}
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                {/* Action buttons */}
                <div className="flex gap-2 mt-3 pt-3 border-t border-slate-200/50">
                  <button
                    onClick={() => handleAddToDay(item)}
                    className="flex-1 flex items-center justify-center gap-1 px-3 py-2 bg-violet-500 text-white text-xs rounded-lg hover:bg-violet-600 transition-colors"
                  >
                    <ArrowRightIcon className="w-3.5 h-3.5" />
                    添加到当天
                  </button>
                  <button
                    onClick={() => deleteBacklog(item.id)}
                    className="p-2 hover:bg-slate-100 rounded-lg text-slate-400 hover:text-rose-500 transition-colors"
                  >
                    <TrashIcon className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

