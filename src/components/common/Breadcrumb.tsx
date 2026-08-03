import { ChevronRight, House } from 'lucide-react'
import { Link } from 'react-router-dom'
import { cn } from '@/utils/cn'

export interface BreadcrumbItem {
  label: string
  to?: string
}

export interface BreadcrumbProps {
  items: BreadcrumbItem[]
  className?: string
  showHome?: boolean
}

export function Breadcrumb({ items, className, showHome = true }: BreadcrumbProps) {
  const allItems: BreadcrumbItem[] = showHome ? [{ label: 'Inicio', to: '/dashboard' }, ...items] : items

  return (
    <nav aria-label="Breadcrumb" className={cn('flex flex-wrap items-center gap-1 text-sm', className)}>
      {allItems.map((item, index) => {
        const isLast = index === allItems.length - 1
        return (
          <span key={`${item.label}-${index}`} className="flex items-center gap-1">
            {index > 0 && <ChevronRight className="h-4 w-4 text-foreground/40" aria-hidden="true" />}
            {item.to && !isLast ? (
              <Link
                to={item.to}
                className="rounded text-foreground/60 transition-colors hover:text-primary"
              >
                {index === 0 && showHome ? <House className="h-4 w-4" aria-hidden="true" /> : item.label}
              </Link>
            ) : (
              <span
                aria-current={isLast ? 'page' : undefined}
                className={cn(isLast ? 'font-medium text-foreground' : 'text-foreground/60')}
              >
                {item.label}
              </span>
            )}
          </span>
        )
      })}
    </nav>
  )
}
