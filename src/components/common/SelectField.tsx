import { forwardRef, useEffect, useState } from 'react'
import type { ChangeEvent, FocusEvent, SelectHTMLAttributes } from 'react'
import { cn } from '@/utils/cn'

export interface SelectOption {
  value: string
  label: string
  disabled?: boolean
}

export type SelectValidator = (value: string) => string | undefined

export interface SelectFieldProps extends SelectHTMLAttributes<HTMLSelectElement> {
  label?: string
  error?: string
  hint?: string
  options?: SelectOption[]
  placeholder?: string
  validate?: SelectValidator
}

export const SelectField = forwardRef<HTMLSelectElement, SelectFieldProps>(
  ({ className, label, error, hint, options = [], placeholder, validate, id, onChange, onBlur, ...props }, ref) => {
    const selectId = id ?? props.name
    const [touched, setTouched] = useState(false)
    const [validationError, setValidationError] = useState<string | undefined>()

    const errorMessage = error ?? (touched ? validationError : undefined)
    const hasValue = props.value !== '' && props.value != null

    useEffect(() => {
      if (!touched) return
      setValidationError(validate ? validate(String(props.value ?? '')) : undefined)
    }, [props.value, validate, touched])

    const handleChange = (event: ChangeEvent<HTMLSelectElement>) => {
      if (touched && validate) setValidationError(validate(event.target.value))
      onChange?.(event)
    }

    const handleBlur = (event: FocusEvent<HTMLSelectElement>) => {
      setTouched(true)
      if (validate) setValidationError(validate(event.target.value))
      onBlur?.(event)
    }

    return (
      <div className="w-full">
        {label && (
          <label htmlFor={selectId} className="mb-1.5 block text-sm font-medium text-foreground">
            {label}
          </label>
        )}
        <div className="relative">
          <select
            ref={ref}
            id={selectId}
            onChange={handleChange}
            onBlur={handleBlur}
            aria-invalid={Boolean(errorMessage)}
            className={cn(
              'h-10 w-full appearance-none rounded-lg border border-foreground/15 bg-white px-3 pr-9 text-sm',
              'transition-colors focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/30',
              'disabled:cursor-not-allowed disabled:bg-foreground/5',
              errorMessage && 'border-red-500 focus:border-red-500 focus:ring-red-500/30',
              !hasValue && 'text-foreground/50',
              className,
            )}
            {...props}
          >
            {placeholder && <option value="">{placeholder}</option>}
            {options.map((option) => (
              <option key={option.value} value={option.value} disabled={option.disabled}>
                {option.label}
              </option>
            ))}
          </select>
          <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-foreground/50">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={2}
              stroke="currentColor"
              className="h-4 w-4"
              aria-hidden="true"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="m19.5 8.25-7.5 7.5-7.5-7.5" />
            </svg>
          </span>
        </div>
        {errorMessage ? (
          <p className="mt-1.5 text-xs text-red-600">{errorMessage}</p>
        ) : hint ? (
          <p className="mt-1.5 text-xs text-foreground/50">{hint}</p>
        ) : null}
      </div>
    )
  },
)

SelectField.displayName = 'SelectField'
