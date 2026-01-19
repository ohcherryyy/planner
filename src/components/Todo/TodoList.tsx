import { useState } from 'react'
import { CheckCircleIcon, PlusIcon } from '@heroicons/react/24/outline'
import type { Todo } from '../../db/types'
import TodoItem from './TodoItem'
import TodoForm from './TodoForm'

interface TodoListProps {
  todos: Todo[]
  date: string
}

export default function TodoList({ todos, date }: TodoListProps) {
  const [editingTodo, setEditingTodo] = useState<Todo | null>(null)

  const sortedTodos = [...todos].sort((a, b) => {
    // Uncompleted first, then by order
    if (a.completed !== b.completed) {
      return a.completed ? 1 : -1
    }
    return a.order - b.order
  })

  const handleEdit = (todo: Todo) => {
    setEditingTodo(todo)
  }

  if (todos.length === 0) {
    return (
      <div className="card text-center py-12">
        <CheckCircleIcon className="w-16 h-16 mx-auto text-slate-200 mb-4" />
        <h3 className="text-lg font-medium text-slate-900 mb-2">
          没有待办事项
        </h3>
        <p className="text-slate-500 mb-4">
          开始添加你的第一个任务吧
        </p>
      </div>
    )
  }

  return (
    <>
      <div className="space-y-2">
        {sortedTodos.map((todo) => (
          <TodoItem 
            key={todo.id} 
            todo={todo} 
            onEdit={handleEdit}
          />
        ))}
      </div>

      {/* Edit Modal */}
      {editingTodo && (
        <TodoForm 
          date={date}
          todo={editingTodo}
          onClose={() => setEditingTodo(null)} 
        />
      )}
    </>
  )
}

