import { useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import type { ZodType, ZodTypeDef } from 'zod'
import { useResumeStore } from '@/store/useResumeStore'
import type { BlockDTO, BlockType } from '@/types/resume'

interface UseBlockFormOptions<T> {
  blockId:       string
  blockType:     BlockType
  // ZodType<output, def, input> — input may differ from output due to .default()
  schema:        ZodType<T, ZodTypeDef, unknown>
  defaultValues: T
}

export function useBlockForm<T extends Record<string, unknown>>({
  blockId,
  blockType,
  schema,
  defaultValues,
}: UseBlockFormOptions<T>) {
  const updateBlock = useResumeStore((s) => s.updateBlock)

  const form = useForm<T>({
    resolver:        zodResolver(schema),
    defaultValues:   defaultValues as never,
    mode:            'onChange',
    reValidateMode:  'onChange',
  })

  // Sync valid form data → ZustandStore in real time (FR-5).
  // blockType is merged back because Zod schemas omit the discriminant field.
  useEffect(() => {
    const subscription = form.watch((data) => {
      const result = schema.safeParse(data)
      if (result.success) {
        updateBlock(blockId, { type: blockType, ...result.data } as unknown as BlockDTO['blockData'])
      }
    })
    return () => subscription.unsubscribe()
  }, [blockId, blockType, schema, updateBlock])

  return form
}
