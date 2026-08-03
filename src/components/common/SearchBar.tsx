import { useEffect, useState } from 'react'
import type { FormEvent, ReactNode } from 'react'
import { cn } from '@/utils/cn'
import { Spinner } from './Spinner'

export interface SearchBarProps {
  value: string
  onChange: (value: string) => void
  placeholder?: string
  onSubmit?: () => void
  onClear?: () => void
  filters?: ReactNode
  loading?: boolean
  debounceMs?: number
  className?: string
}

export function SearchBar({
  value,
  onChange,
  placeholder = 'Buscar…',
  onSubmit,
  onClear,
  filters,
  loading = false,
  debounceMs = 0,
  className,
}: SearchBarProps) {
  const [internalValue, setInternalValue] = useState(value)

  useEffect(() => {
    setInternalValue(value)
  }, [value])

  useEffect(() => {
    if (!debounceMs || internalValue === value) return
    const id = window.setTimeout(() => onChange(internalValue), debounceMs)
    return () => window.clearTimeout(id)
  }, [internalValue, debounceMs, value, onChange])

  const handleInputChange = (next: string) => {
    setInternalValue(next)
    if (!debounceMs) onChange(next)
  }

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault()
    if (debounceMs) onChange(internalValue)
    onSubmit?.()
  }

  const clear = () => {
    setInternalValue('')
    onChange('')
    onClear?.()
  }

  const hasValue = internalValue.length > 0

  return (
    <div className={cn('w-full', className)}>
      <form role="search" onSubmit={handleSubmit} className="relative">
        <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-foreground/50">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={2}
            stroke="currentColor"
            className="h-4 w-4"
            aria-hidden="true"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z"
            />
          </svg>
        </span>
        <input
          type="search"
          value={internalValue}
          onChange={(event) => handleInputChange(event.target.value)}
          placeholder={placeholder}
          aria-label={placeholder}
          className="h-10 w-full rounded-lg border border-foreground/15 bg-white pl-9 pr-16 text-sm placeholder:text-foreground/40 transition-colors focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/30"
        />
        <span className="absolute right-2 top-1/2 flex -translate-y-1/2 items-center gap-1">
          {loading && <Spinner className="h-4 w-4 text-primary" />}
          {hasValue && (
            <button
              type="button"
              onClick={clear}
              aria-label="Limpiar búsqueda"
              className="rounded p-1 text-foreground/50 transition hover:bg-foreground/5 hover:text-foreground"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={2}
                stroke="currentColor"
                className="h-4 w-4"
                aria-hidden="true"
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" />
              </svg>
            </button>
          )}
          <button
            type="submit"
            aria-label="Buscar"
            className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-primary text-white transition hover:bg-secondary"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={2}
              stroke="currentColor"
              className="h-4 w-4"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="m4.5 19.5 15-15m0 0H8.25m11.25 0v11.25"
              />
            </svg>
          </button>
        </span>
      </form>
      {filters && <div className="mt-3 border-t border-foreground/10 pt-3">{filters}</div>}
    </div>
  )
}
