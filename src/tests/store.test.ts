import { describe, it, expect, beforeEach } from 'vitest'
import { useResumeStore } from '@/store/useResumeStore'

// Reset store before each test
beforeEach(() => {
  useResumeStore.getState().resetResume()
})

describe('useResumeStore — blocks', () => {
  it('adds a block', () => {
    useResumeStore.getState().addBlock('SKILLS')
    const blocks = useResumeStore.getState().resume.blocks
    expect(blocks).toHaveLength(1)
    expect(blocks[0].type).toBe('SKILLS')
  })

  it('removes a block', () => {
    useResumeStore.getState().addBlock('SKILLS')
    const id = useResumeStore.getState().resume.blocks[0].id
    useResumeStore.getState().removeBlock(id)
    expect(useResumeStore.getState().resume.blocks).toHaveLength(0)
  })

  it('reorders blocks', () => {
    useResumeStore.getState().addBlock('SKILLS')
    useResumeStore.getState().addBlock('EXPERIENCE')
    useResumeStore.getState().reorderBlocks(0, 1)
    const blocks = useResumeStore.getState().resume.blocks
    expect(blocks[0].type).toBe('EXPERIENCE')
    expect(blocks[1].type).toBe('SKILLS')
  })

  it('toggles block visibility', () => {
    useResumeStore.getState().addBlock('SKILLS')
    const id = useResumeStore.getState().resume.blocks[0].id
    expect(useResumeStore.getState().resume.blocks[0].visible).toBe(true)
    useResumeStore.getState().toggleBlockVisibility(id)
    expect(useResumeStore.getState().resume.blocks[0].visible).toBe(false)
  })

  it('sets active block id', () => {
    useResumeStore.getState().addBlock('EDUCATION')
    const id = useResumeStore.getState().resume.blocks[0].id
    useResumeStore.getState().setActiveBlock(id)
    expect(useResumeStore.getState().activeBlockId).toBe(id)
  })
})

describe('useResumeStore — profile', () => {
  it('updates profile fields', () => {
    useResumeStore.getState().updateProfile({ fullName: 'Иванов Иван' })
    expect(useResumeStore.getState().resume.profile.fullName).toBe('Иванов Иван')
  })
})

describe('useResumeStore — metadata', () => {
  it('updates template id', () => {
    useResumeStore.getState().updateMetadata({ templateId: 'modern' })
    expect(useResumeStore.getState().resume.metadata.templateId).toBe('modern')
  })

  it('updates accent color', () => {
    useResumeStore.getState().updateMetadata({ accentColor: '#ff0000' })
    expect(useResumeStore.getState().resume.metadata.accentColor).toBe('#ff0000')
  })
})

describe('useResumeStore — reset', () => {
  it('clears all data on reset', () => {
    useResumeStore.getState().addBlock('SKILLS')
    useResumeStore.getState().updateProfile({ fullName: 'Тест' })
    useResumeStore.getState().resetResume()
    expect(useResumeStore.getState().resume.blocks).toHaveLength(0)
    expect(useResumeStore.getState().resume.profile.fullName).toBe('')
  })
})
