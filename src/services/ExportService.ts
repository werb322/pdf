import html2canvas from 'html2canvas'
import jsPDF from 'jspdf'

// A4 / Letter dimensions in mm
export type DPIOption = 72 | 144 | 288
export type PageSize  = 'A4' | 'Letter'

export interface ExportOptions {
  filename?:   string
  dpi?:        DPIOption
  pageSize?:   PageSize
  onProgress?: (pct: number) => void
}

// ─── Helpers ─────────────────────────────────────────────────────────────────

function getScale(dpi: DPIOption): number {
  return dpi / 96   // 96 DPI = browser default scale 1
}

function mmToPx(mm: number, dpi: number): number {
  return (mm / 25.4) * dpi
}

/** Trigger a real browser download without relying on jsPDF's file-saver shim.
 *  jsPDF v4 + Vite ESM can silently swallow the pdf.save() call because the
 *  bundled saveAs dependency is not initialised in that context.
 *  Using blob URL + <a download> is the most reliable cross-browser approach. */
function triggerDownload(blob: Blob, filename: string): void {
  const url  = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href     = url
  link.download = filename
  link.style.display = 'none'
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
  // Revoke after a short delay so the browser has time to start the download
  setTimeout(() => URL.revokeObjectURL(url), 10_000)
}

// ─── Main export function ─────────────────────────────────────────────────────

export async function exportToPDF(
  element: HTMLElement,
  options: ExportOptions = {}
): Promise<void> {
  const {
    filename  = 'resume.pdf',
    dpi       = 144,
    pageSize  = 'A4',
    onProgress,
  } = options

  const scale = getScale(dpi)

  onProgress?.(5)

  // Step 1: capture DOM node as canvas
  const canvas = await html2canvas(element, {
    scale,
    useCORS:         true,
    allowTaint:      false,
    backgroundColor: '#ffffff',
    logging:         false,
    removeContainer: true,
    // Scroll the element into the top-left so html2canvas captures everything
    scrollX: 0,
    scrollY: -window.scrollY,
  })

  onProgress?.(50)

  if (canvas.width === 0 || canvas.height === 0) {
    console.error('[ExportService] html2canvas returned an empty canvas — nothing to export.')
    return
  }

  // Step 2: calculate page dimensions in px at the chosen DPI
  const pageMM  = pageSize === 'A4'
    ? { w: 210,   h: 297   }
    : { w: 215.9, h: 279.4 }

  const pageHPx     = mmToPx(pageMM.h, dpi)
  const totalPages  = Math.max(1, Math.ceil(canvas.height / pageHPx))

  // Step 3: build PDF page-by-page
  const pdf = new jsPDF({
    orientation: 'portrait',
    unit:        'mm',
    format:      pageSize === 'A4' ? 'a4' : 'letter',
  })

  for (let page = 0; page < totalPages; page++) {
    if (page > 0) pdf.addPage()

    const sliceCanvas         = document.createElement('canvas')
    sliceCanvas.width         = canvas.width
    const remainingPx         = canvas.height - page * pageHPx
    sliceCanvas.height        = Math.min(pageHPx, remainingPx)

    const ctx = sliceCanvas.getContext('2d')!
    ctx.drawImage(
      canvas,
      0, page * pageHPx,               // source origin
      canvas.width, sliceCanvas.height, // source size
      0, 0,                             // dest origin
      canvas.width, sliceCanvas.height  // dest size
    )

    const imgData  = sliceCanvas.toDataURL('image/jpeg', 0.95)
    const sliceHMM = (sliceCanvas.height / pageHPx) * pageMM.h

    pdf.addImage(imgData, 'JPEG', 0, 0, pageMM.w, sliceHMM)

    onProgress?.(50 + Math.round(((page + 1) / totalPages) * 45))
  }

  onProgress?.(100)

  // Step 4: trigger download via blob URL (works in Vite ESM dev + prod)
  const blob = pdf.output('blob')
  triggerDownload(blob, filename)
}

// ─── Filename helper ──────────────────────────────────────────────────────────

export function buildFilename(fullName: string): string {
  const safe = fullName
    .trim()
    .toLowerCase()
    .replace(/\s+/g, '_')
    .replace(/[^a-zа-яё0-9_]/gi, '')
    || 'resume'
  return `${safe}.pdf`
}
