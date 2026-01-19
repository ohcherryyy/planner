import { useState, useEffect } from 'react'
import type { Knowledge, KnowledgeType } from '../../db/types'
import { useKnowledgeStore } from '../../stores/knowledgeStore'
import { Modal, Button, Input, Textarea, Select } from '../ui'

interface KnowledgeFormProps {
  knowledge?: Knowledge
  onClose: () => void
}

const typeOptions = [
  { value: 'best-practice', label: '最佳实践', color: '#10b981' },
  { value: 'learning', label: '学习笔记', color: '#3b82f6' },
  { value: 'reflection', label: '反思总结', color: '#f59e0b' },
  { value: 'other', label: '其他', color: '#6b7280' }
]

export default function KnowledgeForm({ knowledge, onClose }: KnowledgeFormProps) {
  const { addKnowledge, updateKnowledge, categories } = useKnowledgeStore()
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [formData, setFormData] = useState({
    title: '',
    content: '',
    category: '',
    type: 'learning' as KnowledgeType,
    tags: [] as string[]
  })
  const [tagInput, setTagInput] = useState('')
  const [errors, setErrors] = useState<{ title?: string; content?: string }>({})

  const isEditing = !!knowledge

  const categoryOptions = categories.map(cat => ({
    value: cat.id,
    label: cat.name,
    color: cat.color
  }))

  useEffect(() => {
    if (knowledge) {
      setFormData({
        title: knowledge.title,
        content: knowledge.content,
        category: knowledge.category,
        type: knowledge.type,
        tags: knowledge.tags
      })
    } else if (categories.length > 0) {
      setFormData(prev => ({ ...prev, category: categories[0].id }))
    }
  }, [knowledge, categories])

  const validate = () => {
    const newErrors: { title?: string; content?: string } = {}
    if (!formData.title.trim()) {
      newErrors.title = '请输入标题'
    }
    if (!formData.content.trim()) {
      newErrors.content = '请输入内容'
    }
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!validate()) return

    setIsSubmitting(true)
    try {
      if (isEditing && knowledge) {
        await updateKnowledge(knowledge.id, {
          title: formData.title.trim(),
          content: formData.content.trim(),
          category: formData.category,
          type: formData.type,
          tags: formData.tags
        })
      } else {
        await addKnowledge({
          title: formData.title.trim(),
          content: formData.content.trim(),
          category: formData.category,
          type: formData.type,
          tags: formData.tags
        })
      }
      onClose()
    } catch (error) {
      console.error('Failed to save knowledge:', error)
    } finally {
      setIsSubmitting(false)
    }
  }

  const addTag = () => {
    const tag = tagInput.trim()
    if (tag && !formData.tags.includes(tag)) {
      setFormData({ ...formData, tags: [...formData.tags, tag] })
    }
    setTagInput('')
  }

  const removeTag = (tagToRemove: string) => {
    setFormData({
      ...formData,
      tags: formData.tags.filter(tag => tag !== tagToRemove)
    })
  }

  const handleTagKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      e.preventDefault()
      addTag()
    }
  }

  return (
    <Modal
      isOpen={true}
      onClose={onClose}
      title={isEditing ? '编辑知识条目' : '添加知识条目'}
      size="lg"
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <Input
          label="标题"
          placeholder="输入标题..."
          value={formData.title}
          onChange={(e) => setFormData({ ...formData, title: e.target.value })}
          error={errors.title}
          autoFocus
        />

        <div className="grid grid-cols-2 gap-4">
          <Select
            label="分类"
            value={formData.category}
            onChange={(value) => setFormData({ ...formData, category: value })}
            options={categoryOptions}
            placeholder="选择分类"
          />

          <Select
            label="类型"
            value={formData.type}
            onChange={(value) => setFormData({ ...formData, type: value as KnowledgeType })}
            options={typeOptions}
          />
        </div>

        <Textarea
          label="内容"
          placeholder="记录你的知识..."
          value={formData.content}
          onChange={(e) => setFormData({ ...formData, content: e.target.value })}
          error={errors.content}
          rows={8}
        />

        {/* Tags */}
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">
            标签（可选）
          </label>
          <div className="flex gap-2">
            <Input
              placeholder="添加标签后按回车..."
              value={tagInput}
              onChange={(e) => setTagInput(e.target.value)}
              onKeyDown={handleTagKeyDown}
            />
            <Button type="button" variant="secondary" onClick={addTag}>
              添加
            </Button>
          </div>
          {formData.tags.length > 0 && (
            <div className="flex flex-wrap gap-2 mt-2">
              {formData.tags.map((tag) => (
                <span
                  key={tag}
                  className="inline-flex items-center gap-1 px-2 py-1 bg-slate-100 text-slate-700 text-sm rounded-lg"
                >
                  {tag}
                  <button
                    type="button"
                    onClick={() => removeTag(tag)}
                    className="text-slate-400 hover:text-slate-600"
                  >
                    ×
                  </button>
                </span>
              ))}
            </div>
          )}
        </div>

        {/* Actions */}
        <div className="flex justify-end gap-2 pt-4">
          <Button type="button" variant="secondary" onClick={onClose}>
            取消
          </Button>
          <Button type="submit" isLoading={isSubmitting}>
            {isEditing ? '保存' : '添加'}
          </Button>
        </div>
      </form>
    </Modal>
  )
}

