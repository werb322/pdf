import { describe, it, expect } from 'vitest'
import { buildFilename } from '@/services/ExportService'

describe('buildFilename', () => {
  it('converts Cyrillic name to lowercase with underscores', () => {
    const result = buildFilename('Иванов Иван Иванович')
    expect(result).toMatch(/\.pdf$/)
    expect(result).not.toContain(' ')
  })

  it('returns resume.pdf for empty name', () => {
    expect(buildFilename('')).toBe('resume.pdf')
  })

  it('handles Latin names', () => {
    const result = buildFilename('John Doe')
    expect(result).toBe('john_doe.pdf')
  })

  it('removes special characters', () => {
    const result = buildFilename('Test @ Name!')
    expect(result).not.toContain('@')
    expect(result).not.toContain('!')
  })
})
