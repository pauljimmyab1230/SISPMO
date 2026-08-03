import { cn } from '@/utils/cn'

const PAGE_SIZES = [10, 25, 50] as const
export type PageSize = (typeof PAGE_SIZES)[number]

export interface PaginationProps {
  page: number
  pageSize: number
  total: number
  onPageChange: (page: number) => void
  onPageSizeChange?: (pageSize: number) => void
  pageSizeOptions?: number[]
  siblingCount?: number
  className?: string
}

function getPageItems(current: number, totalPages: number, siblings: number): Array<number | string> {
  if (totalPages <= 1) return [1]
  const candidates = new Set<number>([1, totalPages])
  const start = Math.max(1, current - siblings)
  const end = Math.min(totalPages, current + siblings)
  for (let p = start; p <= end; p++) candidates.add(p)
  const sorted = [...candidates].sort((a, b) => a - b)

  const items: Array<number | string> = []
  let previous = 0
  for (const p of sorted) {
    if (p - previous > 1) items.push(`ellipsis-${previous}`)
    items.push(p)
    previous = p
  }
  return items
}

const baseButton =
  'inline-flex h-9 min-w-9 items-center justify-center rounded-lg px-2 text-sm font-medium transition-colors'

export function Pagination({
  page,
  pageSize,
  total,
  onPageChange,
  onPageSizeChange,
  pageSizeOptions = [...PAGE_SIZES],
  siblingCount = 1,
  className,
}: PaginationProps) {
  const totalPages = Math.max(1, Math.ceil(total / pageSize))
  const safePage = Math.min(Math.max(1, page), totalPages)
  const from = total === 0 ? 0 : (safePage - 1) * pageSize + 1
  const to = Math.min(safePage * pageSize, total)
  const items = getPageItems(safePage, totalPages, siblingCount)

  const goTo = (target: number) => {
    if (target >= 1 && target <= totalPages && target !== safePage) onPageChange(target)
  }

  const arrow = (direction: 'prev' | 'next') => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
      strokeWidth={2}
      stroke="currentColor"
      aria-hidden="true"
      className={cn('h-4 w-4', direction === 'prev' && 'rotate-180')}
    >
      <path strokeLinecap="round" strokeLinejoin="round" d="m8.25 4.5 7.5 7.5-7.5 7.5" />
    </svg>
  )

  return (
    <nav className={cn('flex flex-wrap items-center gap-2', className)} aria-label="Paginación">
      <p className="mr-auto text-sm text-foreground/60">
        {total === 0 ? 'Sin resultados' : `Mostrando ${from}–${to} de ${total}`}
      </p>
      <button
        type="button"
        onClick={() => goTo(safePage - 1)}
        disabled={safePage <= 1}
        className={cn(baseButton, 'text-foreground/70 hover:bg-primary/10 disabled:opacity-40')}
        aria-label="Página anterior"
      >
        {arrow('prev')}
      </button>
      {items.map((item) =>
        typeof item === 'number' ? (
          <button
            key={item}
            type="button"
            onClick={() => goTo(item)}
            aria-current={item === safePage ? 'page' : undefined}
            className={cn(
              baseButton,
              item === safePage
                ? 'bg-primary text-white shadow-sm'
                : 'text-foreground/70 hover:bg-primary/10',
            )}
          >
            {item}
          </button>
        ) : (
          <span key={item} className="px-1 text-sm text-foreground/40">
            …
          </span>
        ),
      )}
      <button
        type="button"
        onClick={() => goTo(safePage + 1)}
        disabled={safePage >= totalPages}
        className={cn(baseButton, 'text-foreground/70 hover:bg-primary/10 disabled:opacity-40')}
        aria-label="Página siguiente"
      >
        {arrow('next')}
      </button>
      {onPageSizeChange && total > 0 && (
        <label className="flex items-center gap-2 text-sm text-foreground/60">
          Filas por página
          <select
            value={pageSize}
            onChange={(event) => onPageSizeChange(Number(event.target.value))}
            className="h-9 rounded-lg border border-foreground/15 bg-white px-2 text-sm text-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
            aria-label="Filas por página"
          >
            {pageSizeOptions.map((size) => (
              <option key={size} value={size}>
                {size}
              </option>
            ))}
          </select>
        </label>
      )}
    </nav>
  )
}
