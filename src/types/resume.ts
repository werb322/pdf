// ─── Block Types ─────────────────────────────────────────────────────────────

export const BLOCK_TYPES = [
  'EXPERIENCE',
  'EDUCATION',
  'SKILLS',
  'LANGUAGES',
  'PROJECTS',
  'ACHIEVEMENTS',
  'CUSTOM',
] as const

export type BlockType = (typeof BLOCK_TYPES)[number]

// ─── Block Data Interfaces ───────────────────────────────────────────────────

export interface ExperienceItem {
  id: string
  company: string
  position: string
  startDate: string
  endDate: string | 'present'
  description?: string
}

export interface EducationItem {
  id: string
  institution: string
  degree: string
  field: string
  startDate: string
  endDate?: string
  grade?: string
}

export interface SkillItem {
  id: string
  name: string
  level: number // 1–5
}

export interface LanguageItem {
  id: string
  name: string
  proficiency: 'A1' | 'A2' | 'B1' | 'B2' | 'C1' | 'C2' | 'Native'
}

export interface ProjectItem {
  id: string
  name: string
  description?: string
  url?: string
  technologies: string[]
}

export interface AchievementItem {
  id: string
  title: string
  date: string
  description?: string
}

export interface CustomData {
  title: string
  content: string
}

// ─── Block Data Union ────────────────────────────────────────────────────────

export type BlockData =
  | { type: 'EXPERIENCE';    items: ExperienceItem[] }
  | { type: 'EDUCATION';     items: EducationItem[] }
  | { type: 'SKILLS';        items: SkillItem[] }
  | { type: 'LANGUAGES';     items: LanguageItem[] }
  | { type: 'PROJECTS';      items: ProjectItem[] }
  | { type: 'ACHIEVEMENTS';  items: AchievementItem[] }
  | { type: 'CUSTOM';        data: CustomData }

// ─── Block DTO ───────────────────────────────────────────────────────────────

export interface BlockDTO {
  id: string
  type: BlockType
  order: number
  visible: boolean
  blockData: BlockData
}

// ─── Profile DTO ─────────────────────────────────────────────────────────────

export interface ProfileDTO {
  fullName: string
  jobTitle: string
  email: string
  phone: string
  location: string
  photo?: string // base64
  summary?: string
}

// ─── Metadata DTO ────────────────────────────────────────────────────────────

export interface MetadataDTO {
  templateId: 'classic' | 'modern'
  accentColor: string
  fontFamily: string
  pageSize: 'A4' | 'Letter'
  language: string
  schemaVersion: number
}

// ─── Resume DTO (root) ───────────────────────────────────────────────────────

export interface ResumeDTO {
  id: string
  createdAt: string
  profile: ProfileDTO
  blocks: BlockDTO[]
  metadata: MetadataDTO
}

// ─── Block labels for UI ─────────────────────────────────────────────────────

export const BLOCK_LABELS: Record<BlockType, string> = {
  EXPERIENCE:   'Опыт работы',
  EDUCATION:    'Образование',
  SKILLS:       'Навыки',
  LANGUAGES:    'Языки',
  PROJECTS:     'Проекты',
  ACHIEVEMENTS: 'Достижения',
  CUSTOM:       'Произвольный блок',
}
