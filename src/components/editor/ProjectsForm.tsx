import { useFieldArray, useWatch } from 'react-hook-form'
import { v4 as uuidv4 } from 'uuid'
import { projectsSchema, type ProjectsFormValues } from '@/schemas'
import { useBlockForm } from '@/hooks/useBlockForm'
import { Input } from '@/components/ui/Input'
import { Textarea } from '@/components/ui/Textarea'
import { Button } from '@/components/ui/Button'
import { FieldErrorMessage } from '@/components/ui/FieldError'
import type { BlockDTO } from '@/types/resume'

interface Props {
  blockId: string
  initial: Extract<BlockDTO['blockData'], { type: 'PROJECTS' }>
}

export function ProjectsForm({ blockId, initial }: Props) {
  const form = useBlockForm<ProjectsFormValues>({
    blockId,
    blockType:     'PROJECTS',
    schema:        projectsSchema,
    defaultValues: { items: initial.items },
  })
  const { register, control, setValue, formState: { errors } } = form
  const { fields, append, remove } = useFieldArray({ control, name: 'items' })

  return (
    <div className="flex flex-col gap-4 p-4">
      {fields.map((field, index) => {
        const techs: string[] = useWatch({ control, name: `items.${index}.technologies` }) ?? []
        return (
          <div key={field.id} className="rounded-lg border border-gray-200 bg-gray-50 p-3">
            <div className="mb-2 flex justify-between">
              <span className="text-xs font-semibold text-gray-500">Проект #{index + 1}</span>
              {fields.length > 1 && (
                <button type="button" onClick={() => remove(index)} className="text-xs text-error-500 hover:underline">Удалить</button>
              )}
            </div>
            <Input label="Название проекта" placeholder="ResumeBuilder" required
              error={!!errors.items?.[index]?.name}
              {...register(`items.${index}.name`)} />
            <FieldErrorMessage error={errors.items?.[index]?.name} />

            <div className="mt-3">
              <Textarea label="Описание" placeholder="Краткое описание проекта..."
                {...register(`items.${index}.description`)} />
            </div>

            <div className="mt-3">
              <Input label="Ссылка (URL)" placeholder="https://github.com/..."
                error={!!errors.items?.[index]?.url}
                {...register(`items.${index}.url`)} />
              <FieldErrorMessage error={errors.items?.[index]?.url} />
            </div>

            <div className="mt-3">
              <label className="mb-1 block text-xs font-medium text-gray-600">Технологии</label>
              <div className="flex flex-wrap gap-1 mb-2">
                {techs.map((t, ti) => (
                  <span key={ti} className="flex items-center gap-1 rounded-full bg-primary-100 px-2 py-0.5 text-xs text-primary-700">
                    {t}
                    <button type="button" onClick={() => setValue(`items.${index}.technologies`, techs.filter((_, i) => i !== ti))} className="text-primary-400 hover:text-error-500">✕</button>
                  </span>
                ))}
              </div>
              <Input placeholder="Добавить технологию (Enter)"
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    e.preventDefault()
                    const val = (e.target as HTMLInputElement).value.trim()
                    if (val) {
                      setValue(`items.${index}.technologies`, [...techs, val]);
                      (e.target as HTMLInputElement).value = ''
                    }
                  }
                }} />
            </div>
          </div>
        )
      })}
      <Button type="button" variant="secondary"
        onClick={() => append({ id: uuidv4(), name: '', description: '', url: '', technologies: [] })}>
        + Добавить проект
      </Button>
    </div>
  )
}
