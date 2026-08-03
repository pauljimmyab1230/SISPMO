import { cn } from '@/utils/cn'
import { Spinner } from './Spinner'

export type LoadingSpinnerSize = 'sm' | 'md' | 'lg' | 'xl'

export interface LoadingSpinnerProps {
  size?: LoadingSpinnerSize
  label?: string
  labelPosition?: 'right' | 'below'
  fullscreen?: boolean
  className?: string
}

const sizeStyles: Record<LoadingSpinnerSize, string> = {
  sm: 'h-4 w-4',
  md: 'h-7 w-7',
  lg: 'h-10 w-10',
  xl: 'h-16 w-16',
}

export function LoadingSpinner({
  size = 'md',
  label,
  labelPosition = 'right',
  fullscreen = false,
  className,
}: LoadingSpinnerProps) {
  if (fullscreen) {
    return (
      <div className="fixed inset-0 z-[100] flex flex-col items-center justify-center gap-3 bg-background/70 backdrop-blur-sm">
        <Spinner className={cn('text-primary', sizeStyles[size])} />
        {label && <p className="text-sm text-foreground/70">{label}</p>}
      </div>
    )
  }

  const below = labelPosition === 'below'
  return (
    <div
      role="status"
      className={cn(
        'flex items-center justify-center text-foreground/60',
        below ? 'flex-col gap-2' : 'gap-2',
        className,
      )}
    >
      <Spinner className={cn('text-primary', sizeStyles[size])} />
      {label && <span className={cn('text-sm', below ? 'text-foreground/70' : undefined)}>{label}</span>}
    </div>
  )
}
