import { useState } from 'react'
import { Button } from '@/components/ui/Button'
import type { DPIOption, PageSize } from '@/services/ExportService'

interface Props {
  isExporting: boolean
  progress:    number
  onExport:    (dpi: DPIOption, pageSize: PageSize) => void
  onClose:     () => void
}

const DPI_OPTIONS: { label: string; value: DPIOption }[] = [
  { label: '72 (низкое)',   value: 72  },
  { label: '144 (норма)',   value: 144 },
  { label: '288 (высокое)', value: 288 },
]

export function ExportModal({ isExporting, progress, onExport, onClose }: Props) {
  const [dpi,      setDpi]      = useState<DPIOption>(144)
  const [pageSize, setPageSize] = useState<PageSize>('A4')

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4"
      onClick={!isExporting ? onClose : undefined}
    >
      <div
        className="w-full max-w-md rounded-xl bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between rounded-t-xl bg-primary-600 px-6 py-4">
          <h2 className="text-base font-bold text-white">Экспорт в PDF</h2>
          {!isExporting && (
            <button onClick={onClose} className="text-white/70 hover:text-white">✕</button>
          )}
        </div>

        {/* Body */}
        <div className="flex flex-col gap-5 px-6 py-5">

          {/* Page format */}
          <div>
            <label className="mb-2 block text-sm font-semibold text-gray-700">Формат страницы</label>
            <div className="flex gap-2">
              {(['A4', 'Letter'] as PageSize[]).map((ps) => (
                <button
                  key={ps}
                  type="button"
                  disabled={isExporting}
                  onClick={() => setPageSize(ps)}
                  className={`rounded-md px-5 py-2 text-sm font-semibold transition-colors ${
                    pageSize === ps
                      ? 'bg-primary-600 text-white'
                      : 'border border-gray-300 text-gray-600 hover:border-primary-400'
                  }`}
                >
                  {ps}
                </button>
              ))}
            </div>
          </div>

          {/* DPI */}
          <div>
            <label className="mb-2 block text-sm font-semibold text-gray-700">Качество (DPI)</label>
            <div className="flex gap-2 flex-wrap">
              {DPI_OPTIONS.map((opt) => (
                <button
                  key={opt.value}
                  type="button"
                  disabled={isExporting}
                  onClick={() => setDpi(opt.value)}
                  className={`rounded-md px-4 py-2 text-sm font-medium transition-colors ${
                    dpi === opt.value
                      ? 'bg-primary-600 text-white'
                      : 'border border-gray-300 text-gray-600 hover:border-primary-400'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          {/* Progress bar */}
          {isExporting && (
            <div>
              <div className="mb-1 flex justify-between text-xs text-gray-500">
                <span>Генерация PDF...</span>
                <span>{progress}%</span>
              </div>
              <div className="h-2 w-full rounded-full bg-gray-200">
                <div
                  className="h-2 rounded-full bg-primary-600 transition-all duration-200"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="flex justify-end gap-3 border-t border-gray-100 px-6 py-4">
          {!isExporting && (
            <Button variant="ghost" onClick={onClose}>Отмена</Button>
          )}
          <Button
            variant="primary"
            loading={isExporting}
            onClick={() => onExport(dpi, pageSize)}
            className="bg-accent-500 hover:bg-accent-600"
          >
            {isExporting ? 'Генерация...' : 'Скачать PDF'}
          </Button>
        </div>
      </div>
    </div>
  )
}
