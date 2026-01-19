import { BookOpenIcon } from '@heroicons/react/24/outline'
import { format } from 'date-fns'
import type { Knowledge } from '../../db/types'
import { Badge } from '../ui'

interface KnowledgeListProps {
  items: Knowledge[]
  onItemClick: (item: Knowledge) => void
}

const typeLabels = {
  'best-practice': '最佳实践',
  'learning': '学习笔记',
  'reflection': '反思总结',
  'other': '其他'
}

const typeColors = {
  'best-practice': 'bg-emerald-100 text-emerald-700',
  'learning': 'bg-blue-100 text-blue-700',
  'reflection': 'bg-amber-100 text-amber-700',
  'other': 'bg-slate-100 text-slate-700'
}

export default function KnowledgeList({ items, onItemClick }: KnowledgeListProps) {
  if (items.length === 0) {
    return (
      <div className="card text-center py-12">
        <BookOpenIcon className="w-16 h-16 mx-auto text-slate-200 mb-4" />
        <h3 className="text-lg font-medium text-slate-900 mb-2">
          没有知识条目
        </h3>
        <p className="text-slate-500">
          开始记录你的学习和经验吧
        </p>
      </div>
    )
  }

  return (
    <div className="grid gap-4">
      {items.map((item) => (
        <div
          key={item.id}
          onClick={() => onItemClick(item)}
          className="card cursor-pointer hover:shadow-md hover:border-primary-200 transition-all"
        >
          <div className="flex items-start justify-between gap-4">
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-2">
                <span className={`text-xs px-2 py-0.5 rounded-full ${typeColors[item.type]}`}>
                  {typeLabels[item.type]}
                </span>
              </div>
              
              <h3 className="text-lg font-medium text-slate-900 mb-2">
                {item.title}
              </h3>
              
              <p className="text-sm text-slate-500 line-clamp-2 mb-3">
                {item.content.replace(/<[^>]*>/g, '').substring(0, 150)}...
              </p>

              <div className="flex items-center gap-2 flex-wrap">
                {item.tags.slice(0, 3).map((tag) => (
                  <Badge key={tag} variant="default" size="sm">
                    {tag}
                  </Badge>
                ))}
                {item.tags.length > 3 && (
                  <span className="text-xs text-slate-400">
                    +{item.tags.length - 3}
                  </span>
                )}
              </div>
            </div>

            <div className="text-right text-sm text-slate-400">
              <p>{format(item.updatedAt, 'M/d')}</p>
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}

