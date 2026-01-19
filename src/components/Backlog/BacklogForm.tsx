import { useState, useEffect } from 'react'
import type { Backlog, Priority } from '../../db/types'
import { useBacklogStore } from '../../stores/backlogStore'
import { Modal, Button, Input, Textarea, Select } from '../ui'

interface BacklogFormProps {
  item?: Backlog
  onClose: () => void
}

const priorityOptions = [
  { value: 'high', label: '高优先级', color: '#ef4444' },
  { value: 'medium', label: '中优先级', color: '#f59e0b' },
  { value: 'low', label: '低优先级', color: '#94a3b8' }
]

export default function BacklogForm({ item, onClose }: BacklogFormProps) {
  const { addBacklog, updateBacklog } = useBacklogStore()
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    priority: 'medium' as Priority,
    tags: [] as string[],
    estimatedDate: ''
  })
  const [tagInput, setTagInput] = useState('')
  const [errors, setErrors] = useState<{ title?: string }>({})

  const isEditing = !!item

  useEffect(() => {
    if (item) {
      setFormData({
        title: item.title,
        description: item.description || '',
        priority: item.priority,
        tags: item.tags,
        estimatedDate: item.estimatedDate || ''
      })
    }
  }, [item])

  const validate = () => {
    const newErrors: { title?: string } = {}
    if (!formData.title.trim()) {
      newErrors.title = '请输入任务标题'
    }
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!validate()) return

    setIsSubmitting(true)
    try {
      if (isEditing && item) {
        await updateBacklog(item.id, {
          title: formData.title.trim(),
          description: formData.description.trim() || undefined,
          priority: formData.priority,
          tags: formData.tags,
          estimatedDate: formData.estimatedDate || undefined
        })
      } else {
        await addBacklog({
          title: formData.title.trim(),
          description: formData.description.trim() || undefined,
          priority: formData.priority,
          completed: false,
          tags: formData.tags,
          estimatedDate: formData.estimatedDate || undefined
        })
      }
      onClose()
    } catch (error) {
      console.error('Failed to save backlog:', error)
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
      title={isEditing ? '编辑积压任务' : '添加积压任务'}
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <Input
          label="任务标题"
          placeholder="输入任务标题..."
          value={formData.title}
          onChange={(e) => setFormData({ ...formData, title: e.target.value })}
          error={errors.title}
          autoFocus
        />

        <Textarea
          label="描述（可选）"
          placeholder="添加任务描述..."
          value={formData.description}
          onChange={(e) => setFormData({ ...formData, description: e.target.value })}
          rows={3}
        />

        <Select
          label="优先级"
          value={formData.priority}
          onChange={(value) => setFormData({ ...formData, priority: value as Priority })}
          options={priorityOptions}
        />

        <Input
          label="预计完成日期（可选）"
          type="date"
          value={formData.estimatedDate}
          onChange={(e) => setFormData({ ...formData, estimatedDate: e.target.value })}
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

