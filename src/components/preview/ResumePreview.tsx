import { forwardRef } from 'react'
import { useResumeStore, selectResume } from '@/store/useResumeStore'
import { ClassicTemplate } from './ClassicTemplate'
import { ModernTemplate } from './ModernTemplate'

export const ResumePreview = forwardRef<HTMLDivElement>((_, ref) => {
  const resume = useResumeStore(selectResume)

  return (
    // A4 aspect ratio wrapper — width driven by container, height auto
    <div
      ref={ref}
      style={{
        width:           '210mm',
        minHeight:       '297mm',
        backgroundColor: '#fff',
        boxShadow:       '0 4px 24px rgba(0,0,0,0.12)',
      }}
    >
      {resume.metadata.templateId === 'classic'
        ? <ClassicTemplate resume={resume} />
        : <ModernTemplate  resume={resume} />
      }
    </div>
  )
})

ResumePreview.displayName = 'ResumePreview'
