import { forwardRef, useEffect, useState } from 'react'
import type { ChangeEvent, FocusEvent, InputHTMLAttributes, ReactNode } from 'react'
import { cn } from '@/utils/cn'

export type InputValidator = (value: string) => string | undefined

export interface InputFieldProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string
  error?: string
  hint?: string
  icon?: ReactNode
  validate?: InputValidator
}

export const InputField = forwardRef<HTMLInputElement, InputFieldProps>(
  ({ className, label, error, hint, icon, validate, id, onChange, onBlur, ...props }, ref) => {
    const inputId = id ?? props.name
    const [touched, setTouched] = useState(false)
    const [validationError, setValidationError] = useState<string | undefined>()

    const errorMessage = error ?? (touched ? validationError : undefined)

    useEffect(() => {
      if (!touched) return
      setValidationError(validate ? validate(String(props.value ?? '')) : undefined)
    }, [props.value, validate, touched])

    const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
      if (touched && validate) setValidationError(validate(event.target.value))
      onChange?.(event)
    }

    const handleBlur = (event: FocusEvent<HTMLInputElement>) => {
      setTouched(true)
      if (validate) setValidationError(validate(event.target.value))
      onBlur?.(event)
    }

    return (
      <div className="w-full">
        {label && (
          <label htmlFor={inputId} className="mb-1.5 block text-sm font-medium text-foreground">
            {label}
          </label>
        )}
        <div className="relative">
          {icon && (
            <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-foreground/50">
              {icon}
            </span>
          )}
          <input
            ref={ref}
            id={inputId}
            onChange={handleChange}
            onBlur={handleBlur}
            aria-invalid={Boolean(errorMessage)}
            className={cn(
              'h-10 w-full rounded-lg border border-foreground/15 bg-white px-3 text-sm',
              'placeholder:text-foreground/40',
              'transition-colors focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/30',
              'disabled:cursor-not-allowed disabled:bg-foreground/5',
              errorMessage && 'border-red-500 focus:border-red-500 focus:ring-red-500/30',
              icon ? 'pl-9' : undefined,
              className,
            )}
            {...props}
          />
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

InputField.displayName = 'InputField'
