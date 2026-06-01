import { useRef, useState } from 'react'
import { exportToPDF, buildFilename } from '@/services/ExportService'
import { useResumeStore, selectProfile, selectIsExporting } from '@/store/useResumeStore'
import type { DPIOption, PageSize } from '@/services/ExportService'

export function useExport() {
  const previewRef  = useRef<HTMLDivElement>(null)
  const [progress, setProgress] = useState(0)

  const profile     = useResumeStore(selectProfile)
  const isExporting = useResumeStore(selectIsExporting)
  const setExporting = useResumeStore((s) => s.setExporting)

  const handleExport = async (
    dpi: DPIOption    = 144,
    pageSize: PageSize = 'A4'
  ) => {
    if (!previewRef.current || isExporting) return

    setExporting(true)
    setProgress(0)

    try {
      await exportToPDF(previewRef.current, {
        filename:   buildFilename(profile.fullName),
        dpi,
        pageSize,
        onProgress: setProgress,
      })
    } catch (err) {
      console.error('[useExport] PDF generation failed:', err)
    } finally {
      setExporting(false)
      setProgress(0)
    }
  }

  return { previewRef, handleExport, isExporting, progress }
}
