import { useState, useEffect } from 'react'
import { PlusIcon, FunnelIcon } from '@heroicons/react/24/outline'
import { useBacklogStore } from '../stores/backlogStore'
import BacklogList from '../components/Backlog/BacklogList'
import BacklogForm from '../components/Backlog/BacklogForm'

export default function BacklogPage() {
  const [showForm, setShowForm] = useState(false)
  const [filter, setFilter] = useState<'all' | 'pending' | 'completed'>('all')
  const { backlogItems, loadBacklog } = useBacklogStore()

  useEffect(() => {
    loadBacklog()
  }, [loadBacklog])

  const filteredItems = backlogItems.filter(item => {
    if (filter === 'pending') return !item.completed
    if (filter === 'completed') return item.completed
    return true
  })

  const pendingCount = backlogItems.filter(b => !b.completed).length
  const completedCount = backlogItems.filter(b => b.completed).length

  return (
    <div className="max-w-4xl mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">积压任务</h1>
          <p className="text-slate-500 text-sm mt-1">
            记录待安排的任务，随时添加到每日待办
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

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4 mb-6">
        <div className="bg-white rounded-xl p-4 border border-slate-200">
          <p className="text-sm text-slate-500">总任务</p>
          <p className="text-2xl font-bold text-slate-900">{backlogItems.length}</p>
        </div>
        <div className="bg-white rounded-xl p-4 border border-slate-200">
          <p className="text-sm text-slate-500">待处理</p>
          <p className="text-2xl font-bold text-amber-600">{pendingCount}</p>
        </div>
        <div className="bg-white rounded-xl p-4 border border-slate-200">
          <p className="text-sm text-slate-500">已完成</p>
          <p className="text-2xl font-bold text-emerald-600">{completedCount}</p>
        </div>
      </div>

      {/* Filter */}
      <div className="card mb-6">
        <div className="flex items-center gap-4">
          <FunnelIcon className="w-5 h-5 text-slate-400" />
          <div className="flex gap-2">
            {[
              { value: 'all', label: '全部' },
              { value: 'pending', label: '待处理' },
              { value: 'completed', label: '已完成' }
            ].map(option => (
              <button
                key={option.value}
                onClick={() => setFilter(option.value as typeof filter)}
                className={`px-3 py-1.5 text-sm rounded-lg transition-colors ${
                  filter === option.value
                    ? 'bg-primary-100 text-primary-700'
                    : 'text-slate-600 hover:bg-slate-100'
                }`}
              >
                {option.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Backlog List */}
      <BacklogList items={filteredItems} />

      {/* Add Backlog Form Modal */}
      {showForm && (
        <BacklogForm onClose={() => setShowForm(false)} />
      )}
    </div>
  )
}

