import { customSchema, type CustomFormValues } from '@/schemas'
import { useBlockForm } from '@/hooks/useBlockForm'
import { Input } from '@/components/ui/Input'
import { Textarea } from '@/components/ui/Textarea'
import { FieldErrorMessage } from '@/components/ui/FieldError'
import type { BlockDTO } from '@/types/resume'

interface Props {
  blockId: string
  initial: Extract<BlockDTO['blockData'], { type: 'CUSTOM' }>
}

export function CustomForm({ blockId, initial }: Props) {
  const form = useBlockForm<CustomFormValues>({
    blockId,
    blockType:     'CUSTOM',
    schema:        customSchema,
    defaultValues: { data: initial.data },
  })
  const { register, formState: { errors } } = form

  return (
    <div className="flex flex-col gap-4 p-4">
      <div>
        <Input label="Заголовок блока (до 60 символов)" placeholder="Волонтёрство" required
          error={!!errors.data?.title}
          {...register('data.title')} />
        <FieldErrorMessage error={errors.data?.title} />
      </div>
      <div>
        <Textarea label="Содержимое (до 1000 символов)" placeholder="Произвольный текст..."
          rows={5}
          error={!!errors.data?.content}
          {...register('data.content')} />
        <FieldErrorMessage error={errors.data?.content} />
      </div>
    </div>
  )
}
