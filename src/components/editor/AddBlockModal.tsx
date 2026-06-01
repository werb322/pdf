import { useResumeStore, selectBlocks } from '@/store/useResumeStore'
import { BLOCK_TYPES, BLOCK_LABELS, type BlockType } from '@/types/resume'
import { Button } from '@/components/ui/Button'

interface Props {
  onClose: () => void
}

// Blocks that can only appear once
const UNIQUE_BLOCKS: BlockType[] = ['EXPERIENCE', 'EDUCATION', 'SKILLS', 'LANGUAGES']

export function AddBlockModal({ onClose }: Props) {
  const blocks   = useResumeStore(selectBlocks)
  const addBlock = useResumeStore((s) => s.addBlock)

  const existingTypes = new Set(blocks.map((b) => b.type))

  function handleAdd(type: BlockType) {
    addBlock(type)
    onClose()
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4" onClick={onClose}>
      <div
        className="w-full max-w-sm rounded-xl bg-white p-6 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-base font-bold text-gray-800">Добавить блок</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-700">✕</button>
        </div>

        <div className="flex flex-col gap-2">
          {BLOCK_TYPES.map((type) => {
            const alreadyAdded = UNIQUE_BLOCKS.includes(type) && existingTypes.has(type)
            return (
              <button
                key={type}
                type="button"
                disabled={alreadyAdded}
                onClick={() => handleAdd(type)}
                className={`flex items-center gap-3 rounded-lg border px-4 py-3 text-left text-sm transition-colors ${
                  alreadyAdded
                    ? 'border-gray-100 bg-gray-50 text-gray-300 cursor-not-allowed'
                    : 'border-gray-200 bg-white text-gray-700 hover:border-primary-400 hover:bg-primary-50'
                }`}
              >
                <span className="font-medium">{BLOCK_LABELS[type]}</span>
                {alreadyAdded && (
                  <span className="ml-auto text-xs text-gray-400">уже добавлен</span>
                )}
              </button>
            )
          })}
        </div>

        <div className="mt-4 flex justify-end">
          <Button variant="ghost" onClick={onClose}>Отмена</Button>
        </div>
      </div>
    </div>
  )
}
