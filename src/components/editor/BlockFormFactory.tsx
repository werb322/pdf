import type { BlockDTO } from '@/types/resume'
import { ExperienceForm } from './ExperienceForm'
import { SkillsForm } from './SkillsForm'

interface Props {
  block: BlockDTO
}

// Lazy imports for other forms to keep bundle size manageable
import { lazy, Suspense } from 'react'
const EducationForm    = lazy(() => import('./EducationForm').then(m => ({ default: m.EducationForm })))
const LanguagesForm    = lazy(() => import('./LanguagesForm').then(m => ({ default: m.LanguagesForm })))
const ProjectsForm     = lazy(() => import('./ProjectsForm').then(m => ({ default: m.ProjectsForm })))
const AchievementsForm = lazy(() => import('./AchievementsForm').then(m => ({ default: m.AchievementsForm })))
const CustomForm       = lazy(() => import('./CustomForm').then(m => ({ default: m.CustomForm })))

export function BlockFormFactory({ block }: Props) {
  const { id, blockData } = block

  const fallback = (
    <div className="p-4 text-sm text-gray-400">Загрузка формы...</div>
  )

  switch (blockData.type) {
    case 'EXPERIENCE':
      return <ExperienceForm blockId={id} initial={blockData} />

    case 'EDUCATION':
      return (
        <Suspense fallback={fallback}>
          <EducationForm blockId={id} initial={blockData} />
        </Suspense>
      )

    case 'SKILLS':
      return <SkillsForm blockId={id} initial={blockData} />

    case 'LANGUAGES':
      return (
        <Suspense fallback={fallback}>
          <LanguagesForm blockId={id} initial={blockData} />
        </Suspense>
      )

    case 'PROJECTS':
      return (
        <Suspense fallback={fallback}>
          <ProjectsForm blockId={id} initial={blockData} />
        </Suspense>
      )

    case 'ACHIEVEMENTS':
      return (
        <Suspense fallback={fallback}>
          <AchievementsForm blockId={id} initial={blockData} />
        </Suspense>
      )

    case 'CUSTOM':
      return (
        <Suspense fallback={fallback}>
          <CustomForm blockId={id} initial={blockData} />
        </Suspense>
      )

    default:
      return null
  }
}
