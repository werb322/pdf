import { describe, it, expect } from 'vitest'
import {
  profileSchema,
  experienceSchema,
  skillsSchema,
  languagesSchema,
} from '@/schemas'

// ─── profileSchema ────────────────────────────────────────────────────────────

describe('profileSchema', () => {
  it('passes with valid data', () => {
    const result = profileSchema.safeParse({
      fullName: 'Иванов Иван',
      jobTitle: 'Developer',
      email:    'ivan@example.com',
      phone:    '+7 999 123 45 67',
    })
    expect(result.success).toBe(true)
  })

  it('rejects empty fullName', () => {
    const result = profileSchema.safeParse({
      fullName: '',
      jobTitle: 'Dev',
      email:    'a@b.com',
      phone:    '+7 999 000 00 00',
    })
    expect(result.success).toBe(false)
  })

  it('rejects invalid email', () => {
    const result = profileSchema.safeParse({
      fullName: 'Иван',
      jobTitle: 'Dev',
      email:    'not-an-email',
      phone:    '+7 999 000 00 00',
    })
    expect(result.success).toBe(false)
  })

  it('rejects summary longer than 600 chars', () => {
    const result = profileSchema.safeParse({
      fullName: 'Иван',
      jobTitle: 'Dev',
      email:    'a@b.com',
      phone:    '+7 999 000 00 00',
      summary:  'x'.repeat(601),
    })
    expect(result.success).toBe(false)
  })
})

// ─── experienceSchema ─────────────────────────────────────────────────────────

describe('experienceSchema', () => {
  const validItem = {
    id:        '00000000-0000-0000-0000-000000000001',
    company:   'ООО Тест',
    position:  'Developer',
    startDate: '2022-06',
    endDate:   'present',
  }

  it('passes with present endDate', () => {
    expect(experienceSchema.safeParse({ items: [validItem] }).success).toBe(true)
  })

  it('passes with date endDate after startDate', () => {
    expect(experienceSchema.safeParse({ items: [{ ...validItem, endDate: '2024-01' }] }).success).toBe(true)
  })

  it('rejects endDate before startDate', () => {
    const result = experienceSchema.safeParse({
      items: [{ ...validItem, startDate: '2023-06', endDate: '2022-01' }],
    })
    expect(result.success).toBe(false)
  })

  it('rejects empty company', () => {
    const result = experienceSchema.safeParse({ items: [{ ...validItem, company: '' }] })
    expect(result.success).toBe(false)
  })

  it('rejects empty items array', () => {
    expect(experienceSchema.safeParse({ items: [] }).success).toBe(false)
  })

  it('rejects invalid startDate format', () => {
    const result = experienceSchema.safeParse({ items: [{ ...validItem, startDate: '2022/06' }] })
    expect(result.success).toBe(false)
  })
})

// ─── skillsSchema ─────────────────────────────────────────────────────────────

describe('skillsSchema', () => {
  const validItem = { id: '1', name: 'React', level: 4 }

  it('passes with valid skill', () => {
    expect(skillsSchema.safeParse({ items: [validItem] }).success).toBe(true)
  })

  it('rejects level > 5', () => {
    expect(skillsSchema.safeParse({ items: [{ ...validItem, level: 6 }] }).success).toBe(false)
  })

  it('rejects level < 1', () => {
    expect(skillsSchema.safeParse({ items: [{ ...validItem, level: 0 }] }).success).toBe(false)
  })

  it('rejects empty name', () => {
    expect(skillsSchema.safeParse({ items: [{ ...validItem, name: '' }] }).success).toBe(false)
  })
})

// ─── languagesSchema ──────────────────────────────────────────────────────────

describe('languagesSchema', () => {
  it('accepts valid proficiency levels', () => {
    const levels = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2', 'Native']
    for (const proficiency of levels) {
      const result = languagesSchema.safeParse({
        items: [{ id: '1', name: 'English', proficiency }],
      })
      expect(result.success).toBe(true)
    }
  })

  it('rejects invalid proficiency', () => {
    expect(languagesSchema.safeParse({ items: [{ id: '1', name: 'English', proficiency: 'D1' }] }).success).toBe(false)
  })
})
