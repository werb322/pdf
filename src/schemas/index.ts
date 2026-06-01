import { z } from 'zod'

// ─── Reusable field schemas ───────────────────────────────────────────────────

const dateSchema = z
  .string()
  .regex(/^\d{4}-\d{2}$/, 'Укажите дату в формате ГГГГ-ММ')

const requiredString = (field: string) =>
  z.string().min(1, `${field} обязательно для заполнения`)

// ─── Profile schema ───────────────────────────────────────────────────────────

export const profileSchema = z.object({
  fullName:  requiredString('Имя'),
  jobTitle:  requiredString('Должность'),
  email: z
    .string()
    .email('Введите корректный адрес электронной почты'),
  phone: z
    .string()
    .regex(
      /^\+?[\d\s\-(]{7,20}$/,
      'Введите номер в формате +7 (XXX) XXX-XX-XX'
    ),
  location:  z.string().optional().default(''),
  photo:     z.string().optional(),
  summary:   z.string().max(600, 'Не более 600 символов').optional(),
})

export type ProfileFormValues = z.infer<typeof profileSchema>

// ─── Experience schema ────────────────────────────────────────────────────────

export const experienceItemSchema = z
  .object({
    id:          z.string(),
    company:     requiredString('Компания'),
    position:    requiredString('Должность'),
    startDate:   dateSchema,
    endDate:     z
      .union([dateSchema, z.literal('present')])
      .optional(),
    description: z.string().optional(),
  })
  .refine(
    (d) => {
      if (!d.endDate || d.endDate === 'present') return true
      return d.startDate <= d.endDate
    },
    {
      message: 'Дата окончания не может быть раньше даты начала',
      path: ['endDate'],
    }
  )

export const experienceSchema = z.object({
  items: z.array(experienceItemSchema).min(1, 'Добавьте хотя бы одну запись'),
})

export type ExperienceFormValues = z.infer<typeof experienceSchema>

// ─── Education schema ─────────────────────────────────────────────────────────

export const educationItemSchema = z.object({
  id:          z.string(),
  institution: requiredString('Учебное заведение'),
  degree:      requiredString('Степень / квалификация'),
  field:       z.string().optional().default(''),
  startDate:   dateSchema,
  endDate:     dateSchema.optional(),
  grade:       z.string().optional(),
})

export const educationSchema = z.object({
  items: z.array(educationItemSchema).min(1, 'Добавьте хотя бы одну запись'),
})

export type EducationFormValues = z.infer<typeof educationSchema>

// ─── Skills schema ────────────────────────────────────────────────────────────

export const skillItemSchema = z.object({
  id:    z.string(),
  name:  requiredString('Навык'),
  level: z.number().int().min(1).max(5),
})

export const skillsSchema = z.object({
  items: z.array(skillItemSchema).min(1, 'Добавьте хотя бы один навык'),
})

export type SkillsFormValues = z.infer<typeof skillsSchema>

// ─── Languages schema ─────────────────────────────────────────────────────────

export const languageItemSchema = z.object({
  id:          z.string(),
  name:        requiredString('Язык'),
  proficiency: z.enum(['A1', 'A2', 'B1', 'B2', 'C1', 'C2', 'Native'], {
    errorMap: () => ({ message: 'Выберите уровень владения' }),
  }),
})

export const languagesSchema = z.object({
  items: z.array(languageItemSchema).min(1, 'Добавьте хотя бы один язык'),
})

export type LanguagesFormValues = z.infer<typeof languagesSchema>

// ─── Projects schema ──────────────────────────────────────────────────────────

export const projectItemSchema = z.object({
  id:           z.string(),
  name:         requiredString('Название проекта'),
  description:  z.string().optional(),
  url:          z
    .string()
    .url('Введите корректную ссылку (начиная с https://)')
    .optional()
    .or(z.literal('')),
  technologies: z.array(z.string()).default([]),
})

export const projectsSchema = z.object({
  items: z.array(projectItemSchema).min(1, 'Добавьте хотя бы один проект'),
})

export type ProjectsFormValues = z.infer<typeof projectsSchema>

// ─── Achievements schema ──────────────────────────────────────────────────────

export const achievementItemSchema = z.object({
  id:          z.string(),
  title:       requiredString('Название'),
  date:        dateSchema,
  description: z.string().optional(),
})

export const achievementsSchema = z.object({
  items: z.array(achievementItemSchema).min(1, 'Добавьте хотя бы одно достижение'),
})

export type AchievementsFormValues = z.infer<typeof achievementsSchema>

// ─── Custom schema ────────────────────────────────────────────────────────────

export const customSchema = z.object({
  data: z.object({
    title:   z.string().min(1, 'Заголовок обязателен').max(60, 'Не более 60 символов'),
    content: z.string().max(1000, 'Не более 1000 символов'),
  }),
})

export type CustomFormValues = z.infer<typeof customSchema>

// ─── Root resume schema (for localStorage validation) ─────────────────────────

export const resumeSchema = z.object({
  id:        z.string().uuid(),
  createdAt: z.string(),
  profile:   profileSchema,
  blocks:    z.array(
    z.object({
      id:        z.string(),
      type:      z.enum(['EXPERIENCE', 'EDUCATION', 'SKILLS', 'LANGUAGES', 'PROJECTS', 'ACHIEVEMENTS', 'CUSTOM']),
      order:     z.number(),
      visible:   z.boolean(),
      blockData: z.any(),
    })
  ),
  metadata: z.object({
    templateId:    z.enum(['classic', 'modern']),
    accentColor:   z.string(),
    fontFamily:    z.string(),
    pageSize:      z.enum(['A4', 'Letter']),
    language:      z.string(),
    schemaVersion: z.number(),
  }),
})
