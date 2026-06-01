import { useSortable } from '@dnd-kit/sortable'
import { CSS } from '@dnd-kit/utilities'
import type { BlockDTO } from '@/types/resume'
import { BLOCK_LABELS } from '@/types/resume'
import { BlockFormFactory } from './BlockFormFactory'
import { useResumeStore } from '@/store/useResumeStore'

interface Props {
  block:       BlockDTO
  isActive:    boolean
  onActivate:  () => void
}

export function BlockItem({ block, isActive, onActivate }: Props) {
  const removeBlock = useResumeStore((s) => s.removeBlock)
  const toggleVisibility = useResumeStore((s) => s.toggleBlockVisibility)

  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: block.id })

  const style = {
    transform:  CSS.Transform.toString(transform),
    transition,
    opacity:    isDragging ? 0.4 : 1,
  }

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={`rounded-lg border bg-white transition-shadow ${
        isActive   ? 'border-primary-600 shadow-md' : 'border-gray-200 shadow-sm'
      } ${isDragging ? 'shadow-xl' : ''}`}
    >
      {/* Header row */}
      <div
        className={`flex items-center gap-2 rounded-t-lg px-3 py-2 cursor-pointer ${
          isActive ? 'bg-primary-600' : 'bg-gray-100'
        }`}
        onClick={onActivate}
      >
        {/* Drag handle */}
        <button
          type="button"
          className={`cursor-grab touch-none p-1 ${isActive ? 'text-white/70 hover:text-white' : 'text-gray-400 hover:text-gray-600'}`}
          aria-label="Перетащить блок"
          {...attributes}
          {...listeners}
          onClick={(e) => e.stopPropagation()}
        >
          <DragHandleIcon />
        </button>

        {/* Block name */}
        <span className={`flex-1 text-sm font-semibold ${isActive ? 'text-white' : 'text-gray-700'}`}>
          {BLOCK_LABELS[block.type]}
        </span>

        {/* Visibility toggle */}
        <button
          type="button"
          title={block.visible ? 'Скрыть блок' : 'Показать блок'}
          onClick={(e) => { e.stopPropagation(); toggleVisibility(block.id) }}
          className={`p-1 text-sm ${isActive ? 'text-white/70 hover:text-white' : 'text-gray-400 hover:text-gray-600'}`}
        >
          {block.visible ? '👁' : '🙈'}
        </button>

        {/* Collapse/expand arrow */}
        <span className={`text-xs ${isActive ? 'text-white' : 'text-gray-400'}`}>
          {isActive ? '▲' : '▼'}
        </span>

        {/* Delete */}
        <button
          type="button"
          title="Удалить блок"
          onClick={(e) => { e.stopPropagation(); removeBlock(block.id) }}
          className={`p-1 text-sm ${isActive ? 'text-white/60 hover:text-white' : 'text-gray-300 hover:text-error-500'}`}
        >
          ✕
        </button>
      </div>

      {/* Form content — shown only when active */}
      {isActive && (
        <div className="border-t border-gray-100">
          <BlockFormFactory block={block} />
        </div>
      )}

      {/* Collapsed summary */}
      {!isActive && (
        <BlockSummary block={block} />
      )}
    </div>
  )
}

// ─── Drag handle icon ─────────────────────────────────────────────────────────

function DragHandleIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
      <circle cx="5" cy="4"  r="1.5"/>
      <circle cx="11" cy="4"  r="1.5"/>
      <circle cx="5" cy="8"  r="1.5"/>
      <circle cx="11" cy="8"  r="1.5"/>
      <circle cx="5" cy="12" r="1.5"/>
      <circle cx="11" cy="12" r="1.5"/>
    </svg>
  )
}

// ─── Collapsed block summary ──────────────────────────────────────────────────

function BlockSummary({ block }: { block: BlockDTO }) {
  const { blockData } = block

  let summary = ''
  switch (blockData.type) {
    case 'EXPERIENCE':
      summary = blockData.items.map((i) => i.company || 'Компания').join(', ')
      break
    case 'EDUCATION':
      summary = blockData.items.map((i) => i.institution || 'Учебное заведение').join(', ')
      break
    case 'SKILLS':
      summary = blockData.items.map((i) => i.name).filter(Boolean).slice(0, 5).join(', ')
      break
    case 'LANGUAGES':
      summary = blockData.items.map((i) => i.name).filter(Boolean).join(', ')
      break
    case 'PROJECTS':
      summary = blockData.items.map((i) => i.name || 'Проект').join(', ')
      break
    case 'ACHIEVEMENTS':
      summary = blockData.items.map((i) => i.title || 'Достижение').join(', ')
      break
    case 'CUSTOM':
      summary = blockData.data.title || 'Произвольный блок'
      break
  }

  return (
    <div className="px-3 py-1.5">
      <p className="truncate text-xs text-gray-400">{summary || '—'}</p>
    </div>
  )
}
