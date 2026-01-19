import { format } from 'date-fns'
import { PencilIcon, TrashIcon, XMarkIcon } from '@heroicons/react/24/outline'
import type { Knowledge } from '../../db/types'
import { useKnowledgeStore } from '../../stores/knowledgeStore'
import { Badge, Button } from '../ui'

interface KnowledgeDetailProps {
  knowledge: Knowledge
  onClose: () => void
  onEdit: (knowledge: Knowledge) => void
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

export default function KnowledgeDetail({ knowledge, onClose, onEdit }: KnowledgeDetailProps) {
  const { deleteKnowledge, categories } = useKnowledgeStore()

  const category = categories.find(c => c.id === knowledge.category)

  const handleDelete = async () => {
    if (confirm('确定要删除这个知识条目吗？')) {
      await deleteKnowledge(knowledge.id)
      onClose()
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/30 backdrop-blur-sm"
        onClick={onClose}
      />
      
      {/* Content */}
      <div className="relative bg-white rounded-2xl shadow-xl w-full max-w-3xl max-h-[90vh] overflow-hidden">
        {/* Header */}
        <div className="sticky top-0 bg-white border-b border-slate-200 px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className={`text-xs px-2 py-0.5 rounded-full ${typeColors[knowledge.type]}`}>
              {typeLabels[knowledge.type]}
            </span>
            {category && (
              <span className="flex items-center gap-1 text-sm text-slate-500">
                <span 
                  className="w-2 h-2 rounded-full" 
                  style={{ backgroundColor: category.color }}
                />
                {category.name}
              </span>
            )}
          </div>
          
          <div className="flex items-center gap-2">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => onEdit(knowledge)}
            >
              <PencilIcon className="w-4 h-4 mr-1" />
              编辑
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={handleDelete}
              className="text-red-600 hover:text-red-700 hover:bg-red-50"
            >
              <TrashIcon className="w-4 h-4 mr-1" />
              删除
            </Button>
            <button
              onClick={onClose}
              className="p-2 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-100"
            >
              <XMarkIcon className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Body */}
        <div className="p-6 overflow-y-auto max-h-[calc(90vh-140px)]">
          <h1 className="text-2xl font-bold text-slate-900 mb-4">
            {knowledge.title}
          </h1>

          {/* Tags */}
          {knowledge.tags.length > 0 && (
            <div className="flex flex-wrap gap-2 mb-6">
              {knowledge.tags.map((tag) => (
                <Badge key={tag} variant="default" size="sm">
                  {tag}
                </Badge>
              ))}
            </div>
          )}

          {/* Content */}
          <div className="prose prose-slate max-w-none">
            <div 
              className="whitespace-pre-wrap text-slate-700 leading-relaxed"
              dangerouslySetInnerHTML={{ __html: knowledge.content }}
            />
          </div>
        </div>

        {/* Footer */}
        <div className="sticky bottom-0 bg-slate-50 border-t border-slate-200 px-6 py-3">
          <div className="flex items-center justify-between text-sm text-slate-500">
            <span>创建于 {format(knowledge.createdAt, 'yyyy年M月d日')}</span>
            <span>更新于 {format(knowledge.updatedAt, 'yyyy年M月d日')}</span>
          </div>
        </div>
      </div>
    </div>
  )
}

