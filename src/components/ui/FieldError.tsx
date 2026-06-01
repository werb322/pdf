import type { FieldError } from 'react-hook-form'

interface Props {
  error?: FieldError
}

export function FieldErrorMessage({ error }: Props) {
  if (!error) return null
  return (
    <p className="mt-1 text-xs text-error-500" role="alert">
      {error.message}
    </p>
  )
}
