import { create } from 'zustand'
import { persist, createJSONStorage } from 'zustand/middleware'
import { v4 as uuidv4 } from 'uuid'
import { arrayMove } from '@dnd-kit/sortable'
import type { ResumeDTO, BlockDTO, BlockType, ProfileDTO, MetadataDTO } from '@/types/resume'
import { createEmptyResume, STORAGE_KEY, SCHEMA_VERSION } from '@/constants'
import { resumeSchema } from '@/schemas'

// ─── Store State ─────────────────────────────────────────────────────────────

interface ResumeState {
  resume: ResumeDTO
  activeBlockId: string | null
  isExporting: boolean

  // Profile actions
  updateProfile: (profile: Partial<ProfileDTO>) => void

  // Block actions
  addBlock: (type: BlockType) => void
  removeBlock: (id: string) => void
  updateBlock: (id: string, blockData: BlockDTO['blockData']) => void
  reorderBlocks: (oldIndex: number, newIndex: number) => void
  toggleBlockVisibility: (id: string) => void
  setActiveBlock: (id: string | null) => void

  // Metadata actions
  updateMetadata: (meta: Partial<MetadataDTO>) => void

  // Export state
  setExporting: (value: boolean) => void

  // Reset
  resetResume: () => void
}

// ─── Default block data factory ───────────────────────────────────────────────

function createDefaultBlockData(type: BlockType): BlockDTO['blockData'] {
  switch (type) {
    case 'EXPERIENCE':
      return {
        type: 'EXPERIENCE',
        items: [{
          id: uuidv4(), company: '', position: '',
          startDate: '', endDate: 'present', description: '',
        }],
      }
    case 'EDUCATION':
      return {
        type: 'EDUCATION',
        items: [{
          id: uuidv4(), institution: '', degree: '',
          field: '', startDate: '', endDate: '', grade: '',
        }],
      }
    case 'SKILLS':
      return {
        type: 'SKILLS',
        items: [{ id: uuidv4(), name: '', level: 3 }],
      }
    case 'LANGUAGES':
      return {
        type: 'LANGUAGES',
        items: [{ id: uuidv4(), name: '', proficiency: 'B1' }],
      }
    case 'PROJECTS':
      return {
        type: 'PROJECTS',
        items: [{
          id: uuidv4(), name: '', description: '',
          url: '', technologies: [],
        }],
      }
    case 'ACHIEVEMENTS':
      return {
        type: 'ACHIEVEMENTS',
        items: [{ id: uuidv4(), title: '', date: '', description: '' }],
      }
    case 'CUSTOM':
      return {
        type: 'CUSTOM',
        data: { title: 'Новый блок', content: '' },
      }
  }
}

// ─── Store ────────────────────────────────────────────────────────────────────

export const useResumeStore = create<ResumeState>()(
  persist(
    (set) => ({
      resume:        createEmptyResume(),
      activeBlockId: null,
      isExporting:   false,

      // ── Profile ──────────────────────────────────────────────────────────
      updateProfile: (profile) =>
        set((s) => ({
          resume: {
            ...s.resume,
            profile: { ...s.resume.profile, ...profile },
          },
        })),

      // ── Blocks ───────────────────────────────────────────────────────────
      addBlock: (type) =>
        set((s) => {
          const newBlock: BlockDTO = {
            id:        uuidv4(),
            type,
            order:     s.resume.blocks.length,
            visible:   true,
            blockData: createDefaultBlockData(type),
          }
          return {
            resume:        { ...s.resume, blocks: [...s.resume.blocks, newBlock] },
            activeBlockId: newBlock.id,
          }
        }),

      removeBlock: (id) =>
        set((s) => ({
          resume: {
            ...s.resume,
            blocks: s.resume.blocks
              .filter((b) => b.id !== id)
              .map((b, i) => ({ ...b, order: i })),
          },
          activeBlockId: s.activeBlockId === id ? null : s.activeBlockId,
        })),

      updateBlock: (id, blockData) =>
        set((s) => ({
          resume: {
            ...s.resume,
            blocks: s.resume.blocks.map((b) =>
              b.id === id ? { ...b, blockData } : b
            ),
          },
        })),

      reorderBlocks: (oldIndex, newIndex) =>
        set((s) => ({
          resume: {
            ...s.resume,
            blocks: arrayMove(s.resume.blocks, oldIndex, newIndex).map(
              (b, i) => ({ ...b, order: i })
            ),
          },
        })),

      toggleBlockVisibility: (id) =>
        set((s) => ({
          resume: {
            ...s.resume,
            blocks: s.resume.blocks.map((b) =>
              b.id === id ? { ...b, visible: !b.visible } : b
            ),
          },
        })),

      setActiveBlock: (id) => set({ activeBlockId: id }),

      // ── Metadata ─────────────────────────────────────────────────────────
      updateMetadata: (meta) =>
        set((s) => ({
          resume: {
            ...s.resume,
            metadata: { ...s.resume.metadata, ...meta },
          },
        })),

      // ── Export ───────────────────────────────────────────────────────────
      setExporting: (value) => set({ isExporting: value }),

      // ── Reset ─────────────────────────────────────────────────────────────
      resetResume: () =>
        set({
          resume:        createEmptyResume(),
          activeBlockId: null,
          isExporting:   false,
        }),
    }),

    {
      name:    STORAGE_KEY,
      storage: createJSONStorage(() => localStorage),
      // Validate data on rehydration via Zod safeParse
      onRehydrateStorage: () => (state) => {
        if (!state) return
        const result = resumeSchema.safeParse(state.resume)
        if (!result.success) {
          console.warn('[ResumeStore] Invalid draft in localStorage, resetting.')
          state.resume = createEmptyResume()
        } else if (state.resume.metadata.schemaVersion !== SCHEMA_VERSION) {
          console.warn('[ResumeStore] Schema version mismatch, resetting.')
          state.resume = createEmptyResume()
        }
      },
    }
  )
)

// ─── Selectors ────────────────────────────────────────────────────────────────

export const selectResume        = (s: ResumeState) => s.resume
export const selectProfile       = (s: ResumeState) => s.resume.profile
export const selectBlocks        = (s: ResumeState) => s.resume.blocks
export const selectMetadata      = (s: ResumeState) => s.resume.metadata
export const selectActiveBlockId = (s: ResumeState) => s.activeBlockId
export const selectIsExporting   = (s: ResumeState) => s.isExporting
