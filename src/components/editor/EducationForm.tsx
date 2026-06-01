import { useFieldArray } from 'react-hook-form'
import { v4 as uuidv4 } from 'uuid'
import { educationSchema, type EducationFormValues } from '@/schemas'
import { useBlockForm } from '@/hooks/useBlockForm'
import { Input } from '@/components/ui/Input'
import { Button } from '@/components/ui/Button'
import { FieldErrorMessage } from '@/components/ui/FieldError'
import type { BlockDTO } from '@/types/resume'

interface Props {
  blockId: string
  initial: Extract<BlockDTO['blockData'], { type: 'EDUCATION' }>
}

export function EducationForm({ blockId, initial }: Props) {
  const form = useBlockForm<EducationFormValues>({
    blockId,
    blockType:     'EDUCATION',
    schema:        educationSchema,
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
              <button type="button" onClick={() => remove(index)} className="text-xs text-error-500 hover:underline">
                Удалить
              </button>
            )}
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <Input label="Учебное заведение" placeholder="МГУ им. Ломоносова" required
                error={!!errors.items?.[index]?.institution}
                {...register(`items.${index}.institution`)} />
              <FieldErrorMessage error={errors.items?.[index]?.institution} />
            </div>
            <div>
              <Input label="Степень / квалификация" placeholder="Бакалавр" required
                error={!!errors.items?.[index]?.degree}
                {...register(`items.${index}.degree`)} />
              <FieldErrorMessage error={errors.items?.[index]?.degree} />
            </div>
          </div>
          <div className="mt-3 grid grid-cols-3 gap-3">
            <div>
              <Input label="Специальность" placeholder="Информатика"
                {...register(`items.${index}.field`)} />
            </div>
            <div>
              <Input label="Дата начала (ГГГГ-ММ)" placeholder="2018-09" required
                error={!!errors.items?.[index]?.startDate}
                {...register(`items.${index}.startDate`)} />
              <FieldErrorMessage error={errors.items?.[index]?.startDate} />
            </div>
            <div>
              <Input label="Дата окончания (ГГГГ-ММ)" placeholder="2022-06"
                error={!!errors.items?.[index]?.endDate}
                {...register(`items.${index}.endDate`)} />
              <FieldErrorMessage error={errors.items?.[index]?.endDate} />
            </div>
          </div>
        </div>
      ))}
      <Button type="button" variant="secondary"
        onClick={() => append({ id: uuidv4(), institution: '', degree: '', field: '', startDate: '', endDate: '', grade: '' })}>
        + Добавить запись
      </Button>
    </div>
  )
}
