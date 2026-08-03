import { forwardRef, useEffect, useState } from 'react'
import type { ChangeEvent, FocusEvent, TextareaHTMLAttributes } from 'react'
import { cn } from '@/utils/cn'

export type TextAreaValidator = (value: string) => string | undefined

export interface TextAreaFieldProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string
  error?: string
  hint?: string
  validate?: TextAreaValidator
}

export const TextAreaField = forwardRef<HTMLTextAreaElement, TextAreaFieldProps>(
  ({ className, label, error, hint, validate, id, onChange, onBlur, rows = 4, ...props }, ref) => {
    const textareaId = id ?? props.name
    const [touched, setTouched] = useState(false)
    const [validationError, setValidationError] = useState<string | undefined>()

    const errorMessage = error ?? (touched ? validationError : undefined)

    useEffect(() => {
      if (!touched) return
      setValidationError(validate ? validate(String(props.value ?? '')) : undefined)
    }, [props.value, validate, touched])

    const handleChange = (event: ChangeEvent<HTMLTextAreaElement>) => {
      if (touched && validate) setValidationError(validate(event.target.value))
      onChange?.(event)
    }

    const handleBlur = (event: FocusEvent<HTMLTextAreaElement>) => {
      setTouched(true)
      if (validate) setValidationError(validate(event.target.value))
      onBlur?.(event)
    }

    return (
      <div className="w-full">
        {label && (
          <label htmlFor={textareaId} className="mb-1.5 block text-sm font-medium text-foreground">
            {label}
          </label>
        )}
        <textarea
          ref={ref}
          id={textareaId}
          rows={rows}
          onChange={handleChange}
          onBlur={handleBlur}
          aria-invalid={Boolean(errorMessage)}
          className={cn(
            'w-full resize-y rounded-lg border border-foreground/15 bg-white px-3 py-2.5 text-sm',
            'placeholder:text-foreground/40',
            'transition-colors focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/30',
            'disabled:cursor-not-allowed disabled:bg-foreground/5',
            errorMessage && 'border-red-500 focus:border-red-500 focus:ring-red-500/30',
            className,
          )}
          {...props}
        />
        {errorMessage ? (
          <p className="mt-1.5 text-xs text-red-600">{errorMessage}</p>
        ) : hint ? (
          <p className="mt-1.5 text-xs text-foreground/50">{hint}</p>
        ) : null}
      </div>
    )
  },
)

TextAreaField.displayName = 'TextAreaField'
