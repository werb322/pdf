import { useFieldArray } from 'react-hook-form'
import { v4 as uuidv4 } from 'uuid'
import { achievementsSchema, type AchievementsFormValues } from '@/schemas'
import { useBlockForm } from '@/hooks/useBlockForm'
import { Input } from '@/components/ui/Input'
import { Textarea } from '@/components/ui/Textarea'
import { Button } from '@/components/ui/Button'
import { FieldErrorMessage } from '@/components/ui/FieldError'
import type { BlockDTO } from '@/types/resume'

interface Props {
  blockId: string
  initial: Extract<BlockDTO['blockData'], { type: 'ACHIEVEMENTS' }>
}

export function AchievementsForm({ blockId, initial }: Props) {
  const form = useBlockForm<AchievementsFormValues>({
    blockId,
    blockType:     'ACHIEVEMENTS',
    schema:        achievementsSchema,
    defaultValues: { items: initial.items },
  })
  const { register, control, formState: { errors } } = form
  const { fields, append, remove } = useFieldArray({ control, name: 'items' })

  return (
    <div className="flex flex-col gap-3 p-4">
      {fields.map((field, index) => (
        <div key={field.id} className="rounded-lg border border-gray-200 bg-gray-50 p-3">
          <div className="mb-2 flex justify-between">
            <span className="text-xs font-semibold text-gray-500">Достижение #{index + 1}</span>
            {fields.length > 1 && (
              <button type="button" onClick={() => remove(index)} className="text-xs text-error-500 hover:underline">Удалить</button>
            )}
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <Input label="Название" placeholder="Победитель хакатона" required
                error={!!errors.items?.[index]?.title}
                {...register(`items.${index}.title`)} />
              <FieldErrorMessage error={errors.items?.[index]?.title} />
            </div>
            <div>
              <Input label="Дата (ГГГГ-ММ)" placeholder="2023-11" required
                error={!!errors.items?.[index]?.date}
                {...register(`items.${index}.date`)} />
              <FieldErrorMessage error={errors.items?.[index]?.date} />
            </div>
          </div>
          <div className="mt-3">
            <Textarea label="Описание" placeholder="Краткое описание достижения..."
              {...register(`items.${index}.description`)} />
          </div>
        </div>
      ))}
      <Button type="button" variant="secondary"
        onClick={() => append({ id: uuidv4(), title: '', date: '', description: '' })}>
        + Добавить достижение
      </Button>
    </div>
  )
}
