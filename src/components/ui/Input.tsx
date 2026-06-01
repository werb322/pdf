import { forwardRef, type InputHTMLAttributes } from 'react'

interface Props extends InputHTMLAttributes<HTMLInputElement> {
  label?:   string
  error?:   boolean
  hint?:    string
}

export const Input = forwardRef<HTMLInputElement, Props>(
  ({ label, error, hint, className = '', ...props }, ref) => (
    <div className="flex flex-col gap-1">
      {label && (
        <label className="text-xs font-medium text-gray-600">
          {label}
          {props.required && <span className="ml-0.5 text-error-500">*</span>}
        </label>
      )}
      <input
        ref={ref}
        className={`
          rounded-md border px-3 py-2 text-sm text-gray-900
          placeholder:text-gray-400
          focus:outline-none focus:ring-2 focus:ring-primary-500
          ${error
            ? 'border-error-500 bg-error-100 focus:ring-error-500'
            : 'border-gray-300 bg-white hover:border-gray-400'
          }
          disabled:bg-gray-50 disabled:text-gray-400
          ${className}
        `}
        {...props}
      />
      {hint && <p className="text-xs text-gray-400">{hint}</p>}
    </div>
  )
)

Input.displayName = 'Input'
