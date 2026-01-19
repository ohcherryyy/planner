import { useState } from 'react'
import { InboxStackIcon } from '@heroicons/react/24/outline'
import type { Backlog } from '../../db/types'
import BacklogItem from './BacklogItem'
import BacklogForm from './BacklogForm'

interface BacklogListProps {
  items: Backlog[]
}

export default function BacklogList({ items }: BacklogListProps) {
  const [editingItem, setEditingItem] = useState<Backlog | null>(null)

  const handleEdit = (item: Backlog) => {
    setEditingItem(item)
  }

  if (items.length === 0) {
    return (
      <div className="card text-center py-12">
        <InboxStackIcon className="w-16 h-16 mx-auto text-slate-200 mb-4" />
        <h3 className="text-lg font-medium text-slate-900 mb-2">
          没有积压任务
        </h3>
        <p className="text-slate-500">
          积压任务是暂时还没有安排的待办事项
        </p>
      </div>
    )
  }

  return (
    <>
      <div className="space-y-2">
        {items.map((item) => (
          <BacklogItem 
            key={item.id} 
            item={item} 
            onEdit={handleEdit}
          />
        ))}
      </div>

      {/* Edit Modal */}
      {editingItem && (
        <BacklogForm 
          item={editingItem}
          onClose={() => setEditingItem(null)} 
        />
      )}
    </>
  )
}

