import { useState, useEffect } from 'react'
import { PlusIcon, MagnifyingGlassIcon, FolderIcon } from '@heroicons/react/24/outline'
import { useKnowledgeStore } from '../stores/knowledgeStore'
import KnowledgeList from '../components/Knowledge/KnowledgeList'
import KnowledgeForm from '../components/Knowledge/KnowledgeForm'
import KnowledgeDetail from '../components/Knowledge/KnowledgeDetail'
import CategoryManager from '../components/Knowledge/CategoryManager'
import type { Knowledge } from '../db/types'

export default function KnowledgePage() {
  const [showForm, setShowForm] = useState(false)
  const [showCategoryManager, setShowCategoryManager] = useState(false)
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null)
  const [selectedKnowledge, setSelectedKnowledge] = useState<Knowledge | null>(null)
  const [searchQuery, setSearchQuery] = useState('')
  const { knowledgeItems, categories, loadKnowledge, loadCategories } = useKnowledgeStore()

  useEffect(() => {
    loadKnowledge()
    loadCategories()
  }, [loadKnowledge, loadCategories])

  const filteredItems = knowledgeItems.filter(item => {
    const matchesCategory = !selectedCategory || item.category === selectedCategory
    const matchesSearch = !searchQuery || 
      item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.content.toLowerCase().includes(searchQuery.toLowerCase())
    return matchesCategory && matchesSearch
  })

  const handleKnowledgeClick = (knowledge: Knowledge) => {
    setSelectedKnowledge(knowledge)
  }

  const handleEditKnowledge = (knowledge: Knowledge) => {
    setSelectedKnowledge(null)
    // Open form with edit mode
  }

  return (
    <div className="max-w-6xl mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">知识库</h1>
          <p className="text-slate-500 text-sm mt-1">
            记录最佳实践、学习笔记和反思总结
          </p>
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => setShowCategoryManager(true)}
            className="btn btn-secondary flex items-center gap-2"
          >
            <FolderIcon className="w-5 h-5" />
            管理分类
          </button>
          <button
            onClick={() => setShowForm(true)}
            className="btn btn-primary flex items-center gap-2"
          >
            <PlusIcon className="w-5 h-5" />
            添加条目
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Sidebar - Categories */}
        <div className="lg:col-span-1">
          <div className="card">
            <h3 className="text-sm font-semibold text-slate-900 mb-3">分类</h3>
            <ul className="space-y-1">
              <li>
                <button
                  onClick={() => setSelectedCategory(null)}
                  className={`w-full text-left px-3 py-2 text-sm rounded-lg transition-colors ${
                    !selectedCategory
                      ? 'bg-primary-100 text-primary-700'
                      : 'text-slate-600 hover:bg-slate-100'
                  }`}
                >
                  全部 ({knowledgeItems.length})
                </button>
              </li>
              {categories.map(category => (
                <li key={category.id}>
                  <button
                    onClick={() => setSelectedCategory(category.id)}
                    className={`w-full text-left px-3 py-2 text-sm rounded-lg transition-colors flex items-center gap-2 ${
                      selectedCategory === category.id
                        ? 'bg-primary-100 text-primary-700'
                        : 'text-slate-600 hover:bg-slate-100'
                    }`}
                  >
                    <span 
                      className="w-2 h-2 rounded-full" 
                      style={{ backgroundColor: category.color }}
                    />
                    {category.name}
                    <span className="ml-auto text-slate-400">
                      {knowledgeItems.filter(k => k.category === category.id).length}
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Type Filter */}
          <div className="card mt-4">
            <h3 className="text-sm font-semibold text-slate-900 mb-3">类型</h3>
            <ul className="space-y-1">
              {[
                { value: 'best-practice', label: '最佳实践', color: 'bg-emerald-500' },
                { value: 'learning', label: '学习笔记', color: 'bg-blue-500' },
                { value: 'reflection', label: '反思总结', color: 'bg-amber-500' },
                { value: 'other', label: '其他', color: 'bg-slate-400' }
              ].map(type => (
                <li key={type.value} className="flex items-center gap-2 px-3 py-2 text-sm text-slate-600">
                  <span className={`w-2 h-2 rounded-full ${type.color}`} />
                  {type.label}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Main Content */}
        <div className="lg:col-span-3">
          {/* Search */}
          <div className="card mb-6">
            <div className="relative">
              <MagnifyingGlassIcon className="w-5 h-5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="搜索知识条目..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="input pl-10"
              />
            </div>
          </div>

          {/* Knowledge List */}
          <KnowledgeList 
            items={filteredItems}
            onItemClick={handleKnowledgeClick}
          />
        </div>
      </div>

      {/* Add Knowledge Form Modal */}
      {showForm && (
        <KnowledgeForm onClose={() => setShowForm(false)} />
      )}

      {/* Category Manager Modal */}
      {showCategoryManager && (
        <CategoryManager onClose={() => setShowCategoryManager(false)} />
      )}

      {/* Knowledge Detail Modal */}
      {selectedKnowledge && (
        <KnowledgeDetail 
          knowledge={selectedKnowledge}
          onClose={() => setSelectedKnowledge(null)}
          onEdit={handleEditKnowledge}
        />
      )}
    </div>
  )
}

