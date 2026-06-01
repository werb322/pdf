import { useState } from 'react'
import { ProfileForm } from './ProfileForm'
import { SortableBlockList } from './SortableBlockList'
import { AddBlockModal } from './AddBlockModal'
import { useResumeStore, selectMetadata } from '@/store/useResumeStore'

export function EditorPanel() {
  const [showAddModal, setShowAddModal]     = useState(false)
  const [showProfile, setShowProfile]       = useState(true)
  const metadata     = useResumeStore(selectMetadata)
  const updateMetadata = useResumeStore((s) => s.updateMetadata)

  return (
    <div className="flex h-full flex-col gap-3 overflow-y-auto p-3">

      {/* Template selector */}
      <div className="flex items-center gap-2 rounded-lg border border-gray-200 bg-white p-3">
        <span className="text-xs font-semibold text-gray-500 mr-1">Шаблон:</span>
        {(['classic', 'modern'] as const).map((id) => (
          <button
            key={id}
            type="button"
            onClick={() => updateMetadata({ templateId: id })}
            className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-colors ${
              metadata.templateId === id
                ? 'bg-primary-600 text-white'
                : 'border border-gray-300 text-gray-600 hover:border-primary-400'
            }`}
          >
            {id === 'classic' ? 'Классика' : 'Современный'}
          </button>
        ))}

        {/* Accent color picker */}
        <div className="ml-auto flex items-center gap-2">
          <span className="text-xs text-gray-400">Цвет:</span>
          <input
            type="color"
            value={metadata.accentColor}
            onChange={(e) => updateMetadata({ accentColor: e.target.value })}
            className="h-7 w-7 cursor-pointer rounded border border-gray-200"
            title="Акцентный цвет"
          />
        </div>
      </div>

      {/* Profile accordion */}
      <div className="rounded-lg border border-gray-200 bg-white shadow-sm">
        <button
          type="button"
          onClick={() => setShowProfile((v) => !v)}
          className={`flex w-full items-center gap-2 rounded-t-lg px-3 py-2 text-left ${
            showProfile ? 'bg-primary-600' : 'bg-gray-100'
          }`}
        >
          <span className={`flex-1 text-sm font-semibold ${showProfile ? 'text-white' : 'text-gray-700'}`}>
            Личные данные
          </span>
          <span className={`text-xs ${showProfile ? 'text-white' : 'text-gray-400'}`}>
            {showProfile ? '▲' : '▼'}
          </span>
        </button>
        {showProfile && (
          <div className="border-t border-gray-100">
            <ProfileForm />
          </div>
        )}
      </div>

      {/* Sortable blocks */}
      <SortableBlockList />

      {/* Add block button */}
      <button
        type="button"
        onClick={() => setShowAddModal(true)}
        className="rounded-lg border-2 border-dashed border-primary-300 py-3 text-sm font-medium text-primary-600 hover:border-primary-500 hover:bg-primary-50 transition-colors"
      >
        + Добавить блок
      </button>

      {showAddModal && <AddBlockModal onClose={() => setShowAddModal(false)} />}
    </div>
  )
}
