import { forwardRef, type TextareaHTMLAttributes } from 'react'

interface Props extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string
  error?: boolean
}

export const Textarea = forwardRef<HTMLTextAreaElement, Props>(
  ({ label, error, className = '', ...props }, ref) => (
    <div className="flex flex-col gap-1">
      {label && (
        <label className="text-xs font-medium text-gray-600">{label}</label>
      )}
      <textarea
        ref={ref}
        rows={3}
        className={`
          rounded-md border px-3 py-2 text-sm text-gray-900 resize-y
          placeholder:text-gray-400
          focus:outline-none focus:ring-2 focus:ring-primary-500
          ${error
            ? 'border-error-500 bg-error-100'
            : 'border-gray-300 bg-white hover:border-gray-400'
          }
          ${className}
        `}
        {...props}
      />
    </div>
  )
)

Textarea.displayName = 'Textarea'
