import { useFieldArray } from 'react-hook-form'
import { v4 as uuidv4 } from 'uuid'
import { languagesSchema, type LanguagesFormValues } from '@/schemas'
import { useBlockForm } from '@/hooks/useBlockForm'
import { Input } from '@/components/ui/Input'
import { Select } from '@/components/ui/Select'
import { Button } from '@/components/ui/Button'
import { FieldErrorMessage } from '@/components/ui/FieldError'
import { PROFICIENCY_LABELS } from '@/constants'
import type { BlockDTO } from '@/types/resume'

const proficiencyOptions = Object.entries(PROFICIENCY_LABELS).map(([value, label]) => ({ value, label }))

interface Props {
  blockId: string
  initial: Extract<BlockDTO['blockData'], { type: 'LANGUAGES' }>
}

export function LanguagesForm({ blockId, initial }: Props) {
  const form = useBlockForm<LanguagesFormValues>({
    blockId,
    blockType:     'LANGUAGES',
    schema:        languagesSchema,
    defaultValues: { items: initial.items },
  })
  const { register, control, formState: { errors } } = form
  const { fields, append, remove } = useFieldArray({ control, name: 'items' })

  return (
    <div className="flex flex-col gap-3 p-4">
      {fields.map((field, index) => (
        <div key={field.id} className="flex items-start gap-3 rounded-lg border border-gray-200 bg-gray-50 p-3">
          <div className="grid flex-1 grid-cols-2 gap-3">
            <div>
              <Input label="Язык" placeholder="Английский" required
                error={!!errors.items?.[index]?.name}
                {...register(`items.${index}.name`)} />
              <FieldErrorMessage error={errors.items?.[index]?.name} />
            </div>
            <div>
              <Select label="Уровень" options={proficiencyOptions} required
                error={!!errors.items?.[index]?.proficiency}
                {...register(`items.${index}.proficiency`)} />
              <FieldErrorMessage error={errors.items?.[index]?.proficiency} />
            </div>
          </div>
          {fields.length > 1 && (
            <button type="button" onClick={() => remove(index)} className="mt-5 text-xs text-error-500 hover:underline">✕</button>
          )}
        </div>
      ))}
      <Button type="button" variant="secondary"
        onClick={() => append({ id: uuidv4(), name: '', proficiency: 'B1' })}>
        + Добавить язык
      </Button>
    </div>
  )
}
