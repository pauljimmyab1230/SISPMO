import { forwardRef } from 'react'
import type { InputHTMLAttributes, ReactNode } from 'react'
import { cn } from '@/utils/cn'

export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string
  error?: string
  hint?: string
  icon?: ReactNode
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ className, label, error, hint, icon, id, ...props }, ref) => {
    const inputId = id ?? props.name

    return (
      <div className="w-full">
        {label && (
          <label
            htmlFor={inputId}
            className="mb-1.5 block text-sm font-medium text-foreground"
          >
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
            className={cn(
              'h-10 w-full rounded-lg border border-foreground/15 bg-white px-3 text-sm',
              'placeholder:text-foreground/40',
              'transition-colors focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/30',
              'disabled:cursor-not-allowed disabled:bg-foreground/5',
              error && 'border-red-500 focus:border-red-500 focus:ring-red-500/30',
              icon ? 'pl-9' : undefined,
              className,
            )}
            aria-invalid={Boolean(error)}
            {...props}
          />
        </div>
        {error ? (
          <p className="mt-1.5 text-xs text-red-600">{error}</p>
        ) : hint ? (
          <p className="mt-1.5 text-xs text-foreground/50">{hint}</p>
        ) : null}
      </div>
    )
  },
)

Input.displayName = 'Input'
