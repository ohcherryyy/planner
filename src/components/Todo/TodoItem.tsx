import { useState } from 'react'
import { 
  PencilIcon, 
  TrashIcon, 
  CalendarIcon,
  EllipsisVerticalIcon 
} from '@heroicons/react/24/outline'
import { Menu, Transition } from '@headlessui/react'
import { Fragment } from 'react'
import type { Todo } from '../../db/types'
import { useTodoStore } from '../../stores/todoStore'
import { Badge } from '../ui'

interface TodoItemProps {
  todo: Todo
  onEdit: (todo: Todo) => void
}

export default function TodoItem({ todo, onEdit }: TodoItemProps) {
  const { toggleComplete, deleteTodo } = useTodoStore()
  const [isDeleting, setIsDeleting] = useState(false)

  const handleToggle = async () => {
    await toggleComplete(todo.id)
  }

  const handleDelete = async () => {
    if (confirm('确定要删除这个待办事项吗？')) {
      setIsDeleting(true)
      await deleteTodo(todo.id)
    }
  }

  const priorityColors = {
    high: 'bg-red-500',
    medium: 'bg-amber-500',
    low: 'bg-slate-300'
  }

  const priorityLabels = {
    high: '高',
    medium: '中',
    low: '低'
  }

  return (
    <div 
      className={`
        group flex items-start gap-3 p-4 rounded-xl border transition-all duration-200
        ${todo.completed 
          ? 'bg-slate-50 border-slate-200' 
          : 'bg-white border-slate-200 hover:border-primary-200 hover:shadow-sm'
        }
        ${isDeleting ? 'opacity-50' : ''}
      `}
    >
      {/* Checkbox */}
      <button
        onClick={handleToggle}
        className={`
          mt-0.5 w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all
          ${todo.completed 
            ? 'bg-emerald-500 border-emerald-500' 
            : 'border-slate-300 hover:border-primary-500'
          }
        `}
      >
        {todo.completed && (
          <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
          </svg>
        )}
      </button>

      {/* Content */}
      <div className="flex-1 min-w-0">
        <div className="flex items-start justify-between gap-2">
          <div className="flex-1">
            <h3 className={`text-sm font-medium ${todo.completed ? 'text-slate-400 line-through' : 'text-slate-900'}`}>
              {todo.title}
            </h3>
            {todo.description && (
              <p className={`text-sm mt-1 ${todo.completed ? 'text-slate-400' : 'text-slate-500'}`}>
                {todo.description}
              </p>
            )}
          </div>

          {/* Priority Badge */}
          <span className={`w-2 h-2 rounded-full flex-shrink-0 mt-1.5 ${priorityColors[todo.priority]}`} 
                title={`优先级: ${priorityLabels[todo.priority]}`}
          />
        </div>

        {/* Tags & Meta */}
        <div className="flex items-center gap-2 mt-2 flex-wrap">
          {todo.tags.map((tag) => (
            <Badge key={tag} variant="default" size="sm">
              {tag}
            </Badge>
          ))}
          {todo.estimatedTime && (
            <span className="text-xs text-slate-400 flex items-center gap-1">
              <CalendarIcon className="w-3 h-3" />
              {todo.estimatedTime}分钟
            </span>
          )}
        </div>
      </div>

      {/* Actions */}
      <Menu as="div" className="relative">
        <Menu.Button className="p-1 rounded-lg text-slate-400 opacity-0 group-hover:opacity-100 hover:text-slate-600 hover:bg-slate-100 transition-all">
          <EllipsisVerticalIcon className="w-5 h-5" />
        </Menu.Button>
        <Transition
          as={Fragment}
          enter="transition ease-out duration-100"
          enterFrom="transform opacity-0 scale-95"
          enterTo="transform opacity-100 scale-100"
          leave="transition ease-in duration-75"
          leaveFrom="transform opacity-100 scale-100"
          leaveTo="transform opacity-0 scale-95"
        >
          <Menu.Items className="absolute right-0 mt-1 w-36 origin-top-right rounded-lg bg-white shadow-lg ring-1 ring-black/5 focus:outline-none z-10">
            <div className="p-1">
              <Menu.Item>
                {({ active }) => (
                  <button
                    onClick={() => onEdit(todo)}
                    className={`${
                      active ? 'bg-slate-100' : ''
                    } flex w-full items-center gap-2 rounded-md px-3 py-2 text-sm text-slate-700`}
                  >
                    <PencilIcon className="w-4 h-4" />
                    编辑
                  </button>
                )}
              </Menu.Item>
              <Menu.Item>
                {({ active }) => (
                  <button
                    onClick={handleDelete}
                    className={`${
                      active ? 'bg-red-50' : ''
                    } flex w-full items-center gap-2 rounded-md px-3 py-2 text-sm text-red-600`}
                  >
                    <TrashIcon className="w-4 h-4" />
                    删除
                  </button>
                )}
              </Menu.Item>
            </div>
          </Menu.Items>
        </Transition>
      </Menu>
    </div>
  )
}

