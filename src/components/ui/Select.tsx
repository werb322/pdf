import { forwardRef, type SelectHTMLAttributes } from 'react'

interface Option {
  value: string
  label: string
}

interface Props extends SelectHTMLAttributes<HTMLSelectElement> {
  label?:   string
  options:  Option[]
  error?:   boolean
}

export const Select = forwardRef<HTMLSelectElement, Props>(
  ({ label, options, error, className = '', ...props }, ref) => (
    <div className="flex flex-col gap-1">
      {label && (
        <label className="text-xs font-medium text-gray-600">
          {label}
          {props.required && <span className="ml-0.5 text-error-500">*</span>}
        </label>
      )}
      <select
        ref={ref}
        className={`
          rounded-md border px-3 py-2 text-sm text-gray-900 bg-white
          focus:outline-none focus:ring-2 focus:ring-primary-500
          ${error ? 'border-error-500' : 'border-gray-300 hover:border-gray-400'}
          ${className}
        `}
        {...props}
      >
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
    </div>
  )
)

Select.displayName = 'Select'
