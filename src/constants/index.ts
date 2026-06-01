import { v4 as uuidv4 } from 'uuid'
import type { ResumeDTO, MetadataDTO, ProfileDTO } from '@/types/resume'

export const SCHEMA_VERSION = 1

export const DEFAULT_METADATA: MetadataDTO = {
  templateId:    'classic',
  accentColor:   '#2d6a9f',
  fontFamily:    'Inter',
  pageSize:      'A4',
  language:      'ru',
  schemaVersion: SCHEMA_VERSION,
}

export const DEFAULT_PROFILE: ProfileDTO = {
  fullName: '',
  jobTitle: '',
  email:    '',
  phone:    '',
  location: '',
  photo:    undefined,
  summary:  '',
}

export const createEmptyResume = (): ResumeDTO => ({
  id:        uuidv4(),
  createdAt: new Date().toISOString(),
  profile:   { ...DEFAULT_PROFILE },
  blocks:    [],
  metadata:  { ...DEFAULT_METADATA },
})

export const PROFICIENCY_LABELS: Record<string, string> = {
  A1:     'A1 — Начальный',
  A2:     'A2 — Элементарный',
  B1:     'B1 — Средний',
  B2:     'B2 — Выше среднего',
  C1:     'C1 — Продвинутый',
  C2:     'C2 — Профессиональный',
  Native: 'Родной',
}

export const SKILL_LEVEL_LABELS: Record<number, string> = {
  1: 'Начальный',
  2: 'Базовый',
  3: 'Средний',
  4: 'Продвинутый',
  5: 'Эксперт',
}

// A4 dimensions in mm
export const A4 = { width: 210, height: 297 }
// Letter dimensions in mm
export const LETTER = { width: 215.9, height: 279.4 }

export const STORAGE_KEY = 'resume-draft'
