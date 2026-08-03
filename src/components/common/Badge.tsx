import type { ReactNode } from 'react'
import { cn } from '@/utils/cn'
import type { BadgeStatus, BadgeTone } from './badgeStatus'
import { statusLabels, statusTones } from './badgeStatus'

export type { BadgeStatus, BadgeTone } from './badgeStatus'

export interface BadgeProps {
  children?: ReactNode
  tone?: BadgeTone
  status?: BadgeStatus
  className?: string
}

const toneStyles: Record<BadgeTone, string> = {
  primary: 'bg-primary/10 text-primary',
  success: 'bg-emerald-100 text-emerald-700',
  warning: 'bg-amber-100 text-amber-700',
  danger: 'bg-red-100 text-red-700',
  info: 'bg-sky-100 text-sky-700',
  neutral: 'bg-foreground/10 text-foreground/70',
}

export function Badge({ children, tone, status, className }: BadgeProps) {
  const resolvedTone = status ? statusTones[status] : tone ?? 'neutral'
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-medium',
        toneStyles[resolvedTone],
        className,
      )}
    >
      {children ?? (status ? statusLabels[status] : null)}
    </span>
  )
}
