import { useState } from 'react'
import { EditorPanel } from './editor/EditorPanel'
import { PreviewPanel } from './preview/PreviewPanel'
import { useResumeStore } from '@/store/useResumeStore'

export function AppLayout() {
  const resetResume = useResumeStore((s) => s.resetResume)
  const [tab, setTab] = useState<'editor' | 'preview'>('editor')
  const [confirmReset, setConfirmReset] = useState(false)

  function handleReset() {
    if (confirmReset) {
      resetResume()
      setConfirmReset(false)
    } else {
      setConfirmReset(true)
      setTimeout(() => setConfirmReset(false), 3000)
    }
  }

  return (
    <div className="flex h-screen flex-col overflow-hidden bg-gray-50">

      {/* ── App Header ──────────────────────────────────────────────────── */}
      <header className="flex items-center justify-between bg-primary-600 px-4 py-3 shadow-md">
        <div className="flex items-center gap-2">
          <span className="text-lg font-bold text-white">ResumeBuilder</span>
          <span className="hidden text-xs text-primary-100 sm:inline">— конструктор резюме</span>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleReset}
            className={`rounded-md border px-3 py-1.5 text-xs font-medium transition-colors ${
              confirmReset
                ? 'border-red-300 bg-red-500 text-white'
                : 'border-white/30 text-white/80 hover:border-white hover:text-white'
            }`}
          >
            {confirmReset ? 'Нажмите ещё раз для сброса' : 'Сбросить'}
          </button>
        </div>
      </header>

      {/* ── Mobile tab bar (< 1024px) ────────────────────────────────── */}
      <div className="flex border-b border-gray-200 bg-white lg:hidden">
        {(['editor', 'preview'] as const).map((t) => (
          <button
            key={t}
            type="button"
            onClick={() => setTab(t)}
            className={`flex-1 py-2 text-sm font-semibold transition-colors ${
              tab === t
                ? 'border-b-2 border-primary-600 text-primary-600'
                : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            {t === 'editor' ? 'Редактор' : 'Превью'}
          </button>
        ))}
      </div>

      {/* ── Main content ─────────────────────────────────────────────── */}
      <main className="flex flex-1 overflow-hidden">

        {/* Desktop: two columns */}
        <div className="hidden lg:flex lg:flex-1 lg:overflow-hidden">
          {/* Left: editor 40% */}
          <div className="w-[40%] overflow-hidden border-r border-gray-200 bg-primary-50">
            <EditorPanel />
          </div>
          {/* Right: preview 60% */}
          <div className="flex-1 overflow-hidden">
            <PreviewPanel />
          </div>
        </div>

        {/* Mobile: one column with tabs */}
        <div className="flex flex-1 overflow-hidden lg:hidden">
          {tab === 'editor' ? (
            <div className="flex-1 overflow-hidden bg-primary-50">
              <EditorPanel />
            </div>
          ) : (
            <div className="flex-1 overflow-hidden">
              <PreviewPanel />
            </div>
          )}
        </div>
      </main>
    </div>
  )
}
