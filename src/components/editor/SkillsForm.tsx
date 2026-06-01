import { useFieldArray } from 'react-hook-form'
import { v4 as uuidv4 } from 'uuid'
import { skillsSchema, type SkillsFormValues } from '@/schemas'
import { useBlockForm } from '@/hooks/useBlockForm'
import { Input } from '@/components/ui/Input'
import { Button } from '@/components/ui/Button'
import { FieldErrorMessage } from '@/components/ui/FieldError'
import { SKILL_LEVEL_LABELS } from '@/constants'
import type { BlockDTO } from '@/types/resume'

interface Props {
  blockId: string
  initial: Extract<BlockDTO['blockData'], { type: 'SKILLS' }>
}

export function SkillsForm({ blockId, initial }: Props) {
  const form = useBlockForm<SkillsFormValues>({
    blockId,
    blockType:     'SKILLS',
    schema:        skillsSchema,
    defaultValues: { items: initial.items },
  })

  const { register, control, watch, setValue, formState: { errors } } = form
  const { fields, append, remove } = useFieldArray({ control, name: 'items' })

  return (
    <div className="flex flex-col gap-3 p-4">
      {fields.map((field, index) => {
        const level = watch(`items.${index}.level`) ?? 3
        return (
          <div key={field.id} className="flex items-start gap-3 rounded-lg border border-gray-200 bg-gray-50 p-3">
            <div className="flex-1">
              <Input
                label="Навык"
                placeholder="React, TypeScript..."
                required
                error={!!errors.items?.[index]?.name}
                {...register(`items.${index}.name`)}
              />
              <FieldErrorMessage error={errors.items?.[index]?.name} />

              <div className="mt-2">
                <label className="mb-1 block text-xs font-medium text-gray-600">
                  Уровень: {SKILL_LEVEL_LABELS[level]}
                </label>
                <input
                  type="range"
                  min={1}
                  max={5}
                  step={1}
                  value={level}
                  onChange={(e) => setValue(`items.${index}.level`, Number(e.target.value))}
                  className="w-full accent-primary-600"
                />
                <div className="flex justify-between text-xs text-gray-400">
                  <span>1</span><span>2</span><span>3</span><span>4</span><span>5</span>
                </div>
              </div>
            </div>

            {fields.length > 1 && (
              <button
                type="button"
                onClick={() => remove(index)}
                className="mt-5 text-xs text-error-500 hover:underline"
              >
                ✕
              </button>
            )}
          </div>
        )
      })}

      <Button
        type="button"
        variant="secondary"
        onClick={() => append({ id: uuidv4(), name: '', level: 3 })}
      >
        + Добавить навык
      </Button>
    </div>
  )
}
