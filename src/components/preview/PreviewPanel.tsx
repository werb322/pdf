import { useState } from 'react'
import { ResumePreview } from './ResumePreview'
import { ExportModal } from './ExportModal'
import { useExport } from '@/hooks/useExport'
import { Button } from '@/components/ui/Button'

export function PreviewPanel() {
  const [showModal, setShowModal]   = useState(false)
  const { previewRef, handleExport, isExporting, progress } = useExport()

  return (
    <div className="flex h-full flex-col">
      {/* Panel header */}
      <div className="flex items-center justify-between border-b border-gray-200 bg-white px-4 py-2">
        <span className="text-xs font-semibold uppercase tracking-wide text-gray-400">Превью</span>
        <Button
          variant="primary"
          className="bg-accent-500 hover:bg-accent-600 text-sm py-1.5"
          onClick={() => setShowModal(true)}
          disabled={isExporting}
        >
          Скачать PDF
        </Button>
      </div>

      {/* Preview scroll area */}
      <div className="flex-1 overflow-auto bg-gray-100 p-6">
        <div className="flex justify-center">
          <ResumePreview ref={previewRef} />
        </div>
      </div>

      {/* Export modal */}
      {showModal && (
        <ExportModal
          isExporting={isExporting}
          progress={progress}
          onClose={() => !isExporting && setShowModal(false)}
          onExport={async (dpi, pageSize) => {
            await handleExport(dpi, pageSize)
            setShowModal(false)
          }}
        />
      )}
    </div>
  )
}
