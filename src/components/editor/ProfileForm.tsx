import { useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { profileSchema, type ProfileFormValues } from '@/schemas'
import { useResumeStore, selectProfile } from '@/store/useResumeStore'
import { Input } from '@/components/ui/Input'
import { Textarea } from '@/components/ui/Textarea'
import { FieldErrorMessage } from '@/components/ui/FieldError'

export function ProfileForm() {
  const profile       = useResumeStore(selectProfile)
  const updateProfile = useResumeStore((s) => s.updateProfile)

  const { register, watch, formState: { errors } } = useForm<ProfileFormValues>({
    resolver:       zodResolver(profileSchema),
    defaultValues:  profile,
    mode:           'onChange',
    reValidateMode: 'onChange',
  })

  // Sync to store on every change
  useEffect(() => {
    const sub = watch((data) => {
      const result = profileSchema.safeParse(data)
      if (result.success) updateProfile(result.data)
    })
    return () => sub.unsubscribe()
  }, [watch, updateProfile])

  return (
    <div className="flex flex-col gap-4 p-4">
      <div className="grid grid-cols-2 gap-3">
        <div>
          <Input
            label="Имя и фамилия"
            placeholder="Иванов Иван Иванович"
            required
            error={!!errors.fullName}
            {...register('fullName')}
          />
          <FieldErrorMessage error={errors.fullName} />
        </div>
        <div>
          <Input
            label="Должность"
            placeholder="Frontend-разработчик"
            required
            error={!!errors.jobTitle}
            {...register('jobTitle')}
          />
          <FieldErrorMessage error={errors.jobTitle} />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div>
          <Input
            label="Email"
            type="email"
            placeholder="ivan@example.com"
            required
            error={!!errors.email}
            {...register('email')}
          />
          <FieldErrorMessage error={errors.email} />
        </div>
        <div>
          <Input
            label="Телефон"
            placeholder="+7 (999) 123-45-67"
            required
            error={!!errors.phone}
            {...register('phone')}
          />
          <FieldErrorMessage error={errors.phone} />
        </div>
      </div>

      <div>
        <Input
          label="Город / страна"
          placeholder="Москва, Россия"
          {...register('location')}
        />
      </div>

      <div>
        <Textarea
          label="Краткое описание (до 600 символов)"
          placeholder="3 года коммерческой разработки на React + TypeScript..."
          error={!!errors.summary}
          {...register('summary')}
        />
        <FieldErrorMessage error={errors.summary} />
      </div>
    </div>
  )
}
