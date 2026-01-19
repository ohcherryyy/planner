import { useState, useEffect } from 'react'
import type { Deadline, Priority, DeadlineType } from '../../db/types'
import { useDeadlineStore } from '../../stores/deadlineStore'
import { Modal, Button, Input, Textarea, Select } from '../ui'

interface DeadlineFormProps {
  initialDate: string
  deadline?: Deadline
  onClose: () => void
}

const priorityOptions = [
  { value: 'high', label: '高优先级', color: '#ef4444' },
  { value: 'medium', label: '中优先级', color: '#f59e0b' },
  { value: 'low', label: '低优先级', color: '#94a3b8' }
]

const typeOptions = [
  { value: 'work', label: '工作', color: '#3b82f6' },
  { value: 'personal', label: '个人', color: '#10b981' },
  { value: 'study', label: '学习', color: '#8b5cf6' },
  { value: 'other', label: '其他', color: '#6b7280' }
]

export default function DeadlineForm({ initialDate, deadline, onClose }: DeadlineFormProps) {
  const { addDeadline, updateDeadline } = useDeadlineStore()
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    date: initialDate,
    time: '',
    priority: 'medium' as Priority,
    type: 'work' as DeadlineType,
    reminder: {
      enabled: false,
      daysBefore: [1]
    }
  })
  const [errors, setErrors] = useState<{ title?: string; date?: string }>({})

  const isEditing = !!deadline

  useEffect(() => {
    if (deadline) {
      setFormData({
        title: deadline.title,
        description: deadline.description || '',
        date: deadline.date,
        time: deadline.time || '',
        priority: deadline.priority,
        type: deadline.type,
        reminder: deadline.reminder
      })
    }
  }, [deadline])

  const validate = () => {
    const newErrors: { title?: string; date?: string } = {}
    if (!formData.title.trim()) {
      newErrors.title = '请输入标题'
    }
    if (!formData.date) {
      newErrors.date = '请选择日期'
    }
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!validate()) return

    setIsSubmitting(true)
    try {
      if (isEditing && deadline) {
        await updateDeadline(deadline.id, {
          title: formData.title.trim(),
          description: formData.description.trim() || undefined,
          date: formData.date,
          time: formData.time || undefined,
          priority: formData.priority,
          type: formData.type,
          reminder: formData.reminder
        })
      } else {
        await addDeadline({
          title: formData.title.trim(),
          description: formData.description.trim() || undefined,
          date: formData.date,
          time: formData.time || undefined,
          priority: formData.priority,
          type: formData.type,
          reminder: formData.reminder,
          completed: false
        })
      }
      onClose()
    } catch (error) {
      console.error('Failed to save deadline:', error)
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <Modal
      isOpen={true}
      onClose={onClose}
      title={isEditing ? '编辑截止日期' : '添加截止日期'}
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

        <Textarea
          label="描述（可选）"
          placeholder="添加描述..."
          value={formData.description}
          onChange={(e) => setFormData({ ...formData, description: e.target.value })}
          rows={3}
        />

        <div className="grid grid-cols-2 gap-4">
          <Input
            label="日期"
            type="date"
            value={formData.date}
            onChange={(e) => setFormData({ ...formData, date: e.target.value })}
            error={errors.date}
          />

          <Input
            label="时间（可选）"
            type="time"
            value={formData.time}
            onChange={(e) => setFormData({ ...formData, time: e.target.value })}
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <Select
            label="优先级"
            value={formData.priority}
            onChange={(value) => setFormData({ ...formData, priority: value as Priority })}
            options={priorityOptions}
          />

          <Select
            label="类型"
            value={formData.type}
            onChange={(value) => setFormData({ ...formData, type: value as DeadlineType })}
            options={typeOptions}
          />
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

