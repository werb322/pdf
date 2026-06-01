import { useFieldArray, Controller } from 'react-hook-form'
import { v4 as uuidv4 } from 'uuid'
import { experienceSchema, type ExperienceFormValues } from '@/schemas'
import { useBlockForm } from '@/hooks/useBlockForm'
import { Input } from '@/components/ui/Input'
import { Textarea } from '@/components/ui/Textarea'
import { Button } from '@/components/ui/Button'
import { FieldErrorMessage } from '@/components/ui/FieldError'
import type { BlockDTO } from '@/types/resume'

interface Props {
  blockId: string
  initial: Extract<BlockDTO['blockData'], { type: 'EXPERIENCE' }>
}

export function ExperienceForm({ blockId, initial }: Props) {
  const form = useBlockForm<ExperienceFormValues>({
    blockId,
    blockType:     'EXPERIENCE',
    schema:        experienceSchema,
    defaultValues: { items: initial.items },
  })

  const { register, control, formState: { errors } } = form

  const { fields, append, remove } = useFieldArray({ control, name: 'items' })

  return (
    <div className="flex flex-col gap-4 p-4">
      {fields.map((field, index) => (
        <div key={field.id} className="rounded-lg border border-gray-200 bg-gray-50 p-3">
          <div className="mb-2 flex items-center justify-between">
            <span className="text-xs font-semibold text-gray-500">Запись #{index + 1}</span>
            {fields.length > 1 && (
              <button
                type="button"
                onClick={() => remove(index)}
                className="text-xs text-error-500 hover:underline"
              >
                Удалить
              </button>
            )}
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <Input
                label="Компания"
                placeholder="ООО Технологии"
                required
                error={!!errors.items?.[index]?.company}
                {...register(`items.${index}.company`)}
              />
              <FieldErrorMessage error={errors.items?.[index]?.company} />
            </div>
            <div>
              <Input
                label="Должность"
                placeholder="Frontend Developer"
                required
                error={!!errors.items?.[index]?.position}
                {...register(`items.${index}.position`)}
              />
              <FieldErrorMessage error={errors.items?.[index]?.position} />
            </div>
          </div>

          <div className="mt-3 grid grid-cols-2 gap-3">
            <div>
              <Input
                label="Дата начала (ГГГГ-ММ)"
                placeholder="2022-06"
                required
                error={!!errors.items?.[index]?.startDate}
                {...register(`items.${index}.startDate`)}
              />
              <FieldErrorMessage error={errors.items?.[index]?.startDate} />
            </div>
            <div>
              <Controller
                control={control}
                name={`items.${index}.endDate`}
                render={({ field }) => (
                  <div className="flex flex-col gap-1">
                    <label className="text-xs font-medium text-gray-600">Дата окончания</label>
                    <div className="flex items-center gap-2">
                      <input
                        type="checkbox"
                        id={`present-${field.name}`}
                        checked={field.value === 'present'}
                        onChange={(e) => field.onChange(e.target.checked ? 'present' : '')}
                        className="h-4 w-4 accent-primary-600"
                      />
                      <label htmlFor={`present-${field.name}`} className="text-xs text-gray-600">
                        По настоящее время
                      </label>
                    </div>
                    {field.value !== 'present' && (
                      <Input
                        placeholder="2024-01"
                        error={!!errors.items?.[index]?.endDate}
                        value={field.value || ''}
                        onChange={field.onChange}
                      />
                    )}
                    <FieldErrorMessage error={errors.items?.[index]?.endDate as never} />
                  </div>
                )}
              />
            </div>
          </div>

          <div className="mt-3">
            <Textarea
              label="Описание обязанностей"
              placeholder="Разработка и поддержка SPA-приложений..."
              error={!!errors.items?.[index]?.description}
              {...register(`items.${index}.description`)}
            />
          </div>
        </div>
      ))}

      <Button
        type="button"
        variant="secondary"
        onClick={() =>
          append({
            id: uuidv4(), company: '', position: '',
            startDate: '', endDate: 'present', description: '',
          })
        }
      >
        + Добавить запись
      </Button>
    </div>
  )
}
