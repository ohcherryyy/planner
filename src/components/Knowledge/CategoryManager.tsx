import { useState } from 'react'
import { PlusIcon, PencilIcon, TrashIcon } from '@heroicons/react/24/outline'
import { useKnowledgeStore } from '../../stores/knowledgeStore'
import { Modal, Button, Input } from '../ui'

interface CategoryManagerProps {
  onClose: () => void
}

const colorOptions = [
  '#3b82f6', '#10b981', '#f59e0b', '#ef4444', 
  '#8b5cf6', '#ec4899', '#06b6d4', '#84cc16'
]

export default function CategoryManager({ onClose }: CategoryManagerProps) {
  const { categories, addCategory, updateCategory, deleteCategory } = useKnowledgeStore()
  const [isAdding, setIsAdding] = useState(false)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [newName, setNewName] = useState('')
  const [newColor, setNewColor] = useState(colorOptions[0])
  const [editName, setEditName] = useState('')
  const [editColor, setEditColor] = useState('')

  const handleAdd = async () => {
    if (!newName.trim()) return
    
    const maxOrder = categories.reduce((max, c) => Math.max(max, c.order), 0)
    await addCategory({
      name: newName.trim(),
      color: newColor,
      order: maxOrder + 1
    })
    setNewName('')
    setNewColor(colorOptions[0])
    setIsAdding(false)
  }

  const startEdit = (category: { id: string; name: string; color: string }) => {
    setEditingId(category.id)
    setEditName(category.name)
    setEditColor(category.color)
  }

  const handleUpdate = async () => {
    if (!editingId || !editName.trim()) return
    
    await updateCategory(editingId, {
      name: editName.trim(),
      color: editColor
    })
    setEditingId(null)
  }

  const handleDelete = async (id: string) => {
    if (confirm('确定要删除这个分类吗？相关的知识条目不会被删除。')) {
      await deleteCategory(id)
    }
  }

  return (
    <Modal isOpen={true} onClose={onClose} title="管理分类">
      <div className="space-y-4">
        {/* Category List */}
        <div className="space-y-2">
          {categories.map((category) => (
            <div
              key={category.id}
              className="flex items-center gap-3 p-3 rounded-lg border border-slate-200 hover:border-slate-300"
            >
              {editingId === category.id ? (
                <>
                  <div className="flex gap-1">
                    {colorOptions.map((color) => (
                      <button
                        key={color}
                        onClick={() => setEditColor(color)}
                        className={`w-6 h-6 rounded-full transition-all ${
                          editColor === color ? 'ring-2 ring-offset-2 ring-primary-500' : ''
                        }`}
                        style={{ backgroundColor: color }}
                      />
                    ))}
                  </div>
                  <Input
                    value={editName}
                    onChange={(e) => setEditName(e.target.value)}
                    className="flex-1"
                    autoFocus
                  />
                  <Button size="sm" onClick={handleUpdate}>
                    保存
                  </Button>
                  <Button size="sm" variant="ghost" onClick={() => setEditingId(null)}>
                    取消
                  </Button>
                </>
              ) : (
                <>
                  <span
                    className="w-4 h-4 rounded-full flex-shrink-0"
                    style={{ backgroundColor: category.color }}
                  />
                  <span className="flex-1 text-slate-900">{category.name}</span>
                  <button
                    onClick={() => startEdit(category)}
                    className="p-1 text-slate-400 hover:text-slate-600"
                  >
                    <PencilIcon className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => handleDelete(category.id)}
                    className="p-1 text-slate-400 hover:text-red-600"
                  >
                    <TrashIcon className="w-4 h-4" />
                  </button>
                </>
              )}
            </div>
          ))}
        </div>

        {/* Add New Category */}
        {isAdding ? (
          <div className="p-3 rounded-lg border-2 border-dashed border-primary-200 bg-primary-50">
            <div className="flex gap-3 mb-3">
              <div className="flex gap-1">
                {colorOptions.map((color) => (
                  <button
                    key={color}
                    onClick={() => setNewColor(color)}
                    className={`w-6 h-6 rounded-full transition-all ${
                      newColor === color ? 'ring-2 ring-offset-2 ring-primary-500' : ''
                    }`}
                    style={{ backgroundColor: color }}
                  />
                ))}
              </div>
            </div>
            <div className="flex gap-2">
              <Input
                placeholder="输入分类名称..."
                value={newName}
                onChange={(e) => setNewName(e.target.value)}
                className="flex-1"
                autoFocus
              />
              <Button onClick={handleAdd}>添加</Button>
              <Button variant="ghost" onClick={() => setIsAdding(false)}>取消</Button>
            </div>
          </div>
        ) : (
          <button
            onClick={() => setIsAdding(true)}
            className="w-full py-3 border-2 border-dashed border-slate-200 rounded-lg text-slate-500 hover:border-primary-200 hover:text-primary-600 transition-colors flex items-center justify-center gap-2"
          >
            <PlusIcon className="w-5 h-5" />
            添加分类
          </button>
        )}

        {/* Close Button */}
        <div className="flex justify-end pt-4">
          <Button variant="secondary" onClick={onClose}>
            关闭
          </Button>
        </div>
      </div>
    </Modal>
  )
}

