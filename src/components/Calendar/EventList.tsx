import { CalendarIcon, PlusIcon } from '@heroicons/react/24/outline'
import type { Deadline } from '../../db/types'
import { useDeadlineStore } from '../../stores/deadlineStore'
import { Badge } from '../ui'

interface EventListProps {
  deadlines: Deadline[]
  selectedDate: string | null
  onAddClick: () => void
}

const typeLabels = {
  work: '工作',
  personal: '个人',
  study: '学习',
  other: '其他'
}

const typeColors = {
  work: 'bg-blue-100 text-blue-700',
  personal: 'bg-emerald-100 text-emerald-700',
  study: 'bg-violet-100 text-violet-700',
  other: 'bg-slate-100 text-slate-700'
}

export default function EventList({ deadlines, selectedDate, onAddClick }: EventListProps) {
  const { toggleComplete, deleteDeadline } = useDeadlineStore()

  const handleToggle = async (id: string) => {
    await toggleComplete(id)
  }

  const handleDelete = async (id: string) => {
    if (confirm('确定要删除这个截止日期吗？')) {
      await deleteDeadline(id)
    }
  }

  if (!selectedDate) {
    return (
      <div className="text-center py-8 text-slate-500">
        <CalendarIcon className="w-12 h-12 mx-auto mb-2 text-slate-300" />
        <p>点击日期查看事件</p>
      </div>
    )
  }

  if (deadlines.length === 0) {
    return (
      <div className="text-center py-8">
        <CalendarIcon className="w-12 h-12 mx-auto mb-2 text-slate-300" />
        <p className="text-slate-500 mb-4">这一天没有截止日期</p>
        <button
          onClick={onAddClick}
          className="inline-flex items-center gap-2 text-primary-600 hover:text-primary-700"
        >
          <PlusIcon className="w-5 h-5" />
          添加截止日期
        </button>
      </div>
    )
  }

  return (
    <div className="space-y-3">
      {deadlines.map((deadline) => (
        <div
          key={deadline.id}
          className={`
            p-3 rounded-lg border transition-all
            ${deadline.completed 
              ? 'bg-slate-50 border-slate-200' 
              : 'bg-white border-slate-200 hover:border-primary-200'
            }
          `}
        >
          <div className="flex items-start gap-3">
            {/* Checkbox */}
            <button
              onClick={() => handleToggle(deadline.id)}
              className={`
                mt-0.5 w-4 h-4 rounded border-2 flex items-center justify-center transition-all
                ${deadline.completed 
                  ? 'bg-emerald-500 border-emerald-500' 
                  : 'border-slate-300 hover:border-primary-500'
                }
              `}
            >
              {deadline.completed && (
                <svg className="w-2.5 h-2.5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                </svg>
              )}
            </button>

            {/* Content */}
            <div className="flex-1 min-w-0">
              <div className="flex items-start justify-between gap-2">
                <h4 className={`text-sm font-medium ${deadline.completed ? 'text-slate-400 line-through' : 'text-slate-900'}`}>
                  {deadline.title}
                </h4>
                <span className={`text-xs px-2 py-0.5 rounded-full ${typeColors[deadline.type]}`}>
                  {typeLabels[deadline.type]}
                </span>
              </div>
              
              {deadline.description && (
                <p className="text-sm text-slate-500 mt-1">{deadline.description}</p>
              )}

              {deadline.time && (
                <p className="text-xs text-slate-400 mt-1">
                  {deadline.time}
                </p>
              )}
            </div>
          </div>

          {/* Actions */}
          <div className="flex justify-end gap-2 mt-2">
            <button
              onClick={() => handleDelete(deadline.id)}
              className="text-xs text-red-500 hover:text-red-600"
            >
              删除
            </button>
          </div>
        </div>
      ))}

      <button
        onClick={onAddClick}
        className="w-full py-2 text-center text-sm text-primary-600 hover:text-primary-700 hover:bg-primary-50 rounded-lg transition-colors"
      >
        <PlusIcon className="w-4 h-4 inline-block mr-1" />
        添加截止日期
      </button>
    </div>
  )
}

