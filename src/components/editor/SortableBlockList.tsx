import {
  DndContext,
  DragOverlay,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  type DragEndEvent,
  type DragStartEvent,
} from '@dnd-kit/core'
import {
  SortableContext,
  sortableKeyboardCoordinates,
  verticalListSortingStrategy,
} from '@dnd-kit/sortable'
import { useState } from 'react'
import { useResumeStore, selectBlocks, selectActiveBlockId } from '@/store/useResumeStore'
import { BlockItem } from './BlockItem'
import { BLOCK_LABELS } from '@/types/resume'

export function SortableBlockList() {
  const blocks        = useResumeStore(selectBlocks)
  const activeBlockId = useResumeStore(selectActiveBlockId)
  const reorderBlocks = useResumeStore((s) => s.reorderBlocks)
  const setActiveBlock = useResumeStore((s) => s.setActiveBlock)

  const [draggingId, setDraggingId] = useState<string | null>(null)

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: { distance: 8 },
    }),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  )

  function handleDragStart({ active }: DragStartEvent) {
    setDraggingId(active.id as string)
  }

  function handleDragEnd({ active, over }: DragEndEvent) {
    setDraggingId(null)
    if (!over || active.id === over.id) return
    const oldIndex = blocks.findIndex((b) => b.id === active.id)
    const newIndex = blocks.findIndex((b) => b.id === over.id)
    if (oldIndex !== -1 && newIndex !== -1) {
      reorderBlocks(oldIndex, newIndex)
    }
  }

  const draggingBlock = blocks.find((b) => b.id === draggingId)

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={closestCenter}
      onDragStart={handleDragStart}
      onDragEnd={handleDragEnd}
    >
      <SortableContext
        items={blocks.map((b) => b.id)}
        strategy={verticalListSortingStrategy}
      >
        <div className="flex flex-col gap-2">
          {blocks.map((block) => (
            <BlockItem
              key={block.id}
              block={block}
              isActive={activeBlockId === block.id}
              onActivate={() =>
                setActiveBlock(activeBlockId === block.id ? null : block.id)
              }
            />
          ))}
        </div>
      </SortableContext>

      {/* DragOverlay renders outside normal flow */}
      <DragOverlay>
        {draggingBlock && (
          <div className="rounded-lg border border-primary-600 bg-white px-3 py-2 shadow-xl ring-2 ring-primary-300 opacity-95">
            <span className="text-sm font-semibold text-primary-600">
              {BLOCK_LABELS[draggingBlock.type]}
            </span>
          </div>
        )}
      </DragOverlay>
    </DndContext>
  )
}
