import type { ReactNode } from 'react'
import { cn } from '@/utils/cn'
import { Spinner } from './Spinner'
import { Pagination } from './Pagination'

export type SortDirection = 'asc' | 'desc'

export interface Column<T> {
  key: string
  header: string
  render?: (row: T) => ReactNode
  className?: string
  align?: 'left' | 'center' | 'right'
  sortable?: boolean
  sortValue?: (row: T) => string | number
}

export interface TablePagination {
  page: number
  pageSize: number
  total: number
  onPageChange: (page: number) => void
  onPageSizeChange?: (pageSize: number) => void
  pageSizeOptions?: number[]
}

export interface TableProps<T> {
  columns: Column<T>[]
  data: T[]
  rowKey: (row: T) => string
  loading?: boolean
  emptyMessage?: string
  onRowClick?: (row: T) => void
  sortBy?: string
  sortDir?: SortDirection
  onSortChange?: (sortBy: string, sortDir: SortDirection) => void
  pagination?: TablePagination
}

const alignStyles = {
  left: 'text-left',
  center: 'text-center',
  right: 'text-right',
} as const

function SortIcon({ active, direction }: { active: boolean; direction?: SortDirection }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
      strokeWidth={2}
      stroke="currentColor"
      aria-hidden="true"
      className={cn('h-3.5 w-3.5', active ? 'text-primary' : 'text-foreground/30')}
    >
      {active && direction === 'asc' ? (
        <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 15.75 7.5-7.5 7.5 7.5" />
      ) : active && direction === 'desc' ? (
        <path strokeLinecap="round" strokeLinejoin="round" d="m19.5 8.25-7.5 7.5-7.5-7.5" />
      ) : (
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M3 7.5 7.5 3m0 0L12 7.5M7.5 3v13.5m13.5 0L12 21m0 0-4.5-4.5m4.5 4.5V7.5"
        />
      )}
    </svg>
  )
}

export function Table<T>({
  columns,
  data,
  rowKey,
  loading,
  emptyMessage = 'Sin registros',
  onRowClick,
  sortBy,
  sortDir = 'asc',
  onSortChange,
  pagination,
}: TableProps<T>) {
  const handleSort = (column: Column<T>) => {
    if (!onSortChange || !column.sortable) return
    const nextDir: SortDirection = sortBy === column.key && sortDir === 'asc' ? 'desc' : 'asc'
    onSortChange(column.key, nextDir)
  }

  return (
    <div className="w-full">
      <div className="w-full overflow-x-auto">
        <table className="w-full min-w-full divide-y divide-foreground/10">
          <thead>
            <tr className="bg-background">
              {columns.map((column) => {
                const align = column.align ?? 'left'
                const isActive = sortBy === column.key
                const headerContent = (
                  <span className="inline-flex items-center gap-1">
                    {column.header}
                    {column.sortable && <SortIcon active={isActive} direction={isActive ? sortDir : undefined} />}
                  </span>
                )

                return (
                  <th
                    key={column.key}
                    scope="col"
                    className={cn(
                      'px-4 py-3 text-xs font-semibold uppercase tracking-wide text-foreground/60',
                      alignStyles[align],
                    )}
                  >
                    {column.sortable ? (
                      <button
                        type="button"
                        onClick={() => handleSort(column)}
                        className={cn(
                          'inline-flex items-center gap-1 rounded transition-colors hover:text-foreground',
                          isActive && 'text-primary',
                        )}
                      >
                        {headerContent}
                      </button>
                    ) : (
                      headerContent
                    )}
                  </th>
                )
              })}
            </tr>
          </thead>
          <tbody className="divide-y divide-foreground/5 bg-white">
            {data.map((row) => (
              <tr
                key={rowKey(row)}
                onClick={onRowClick ? () => onRowClick(row) : undefined}
                className={cn(
                  'transition-colors',
                  onRowClick ? 'cursor-pointer hover:bg-primary/5' : undefined,
                )}
              >
                {columns.map((column) => (
                  <td
                    key={column.key}
                    className={cn(
                      'px-4 py-3 text-sm text-foreground',
                      alignStyles[column.align ?? 'left'],
                      column.className,
                    )}
                  >
                    {column.render ? column.render(row) : String((row as Record<string, unknown>)[column.key] ?? '')}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {loading && (
        <div className="flex h-40 items-center justify-center">
          <Spinner className="h-8 w-8 text-primary" />
        </div>
      )}
      {!loading && data.length === 0 && (
        <div className="flex h-40 items-center justify-center text-foreground/50">
          <span className="text-sm">{emptyMessage}</span>
        </div>
      )}

      {pagination && data.length > 0 && (
        <div className="border-t border-foreground/10 px-4 py-3">
          <Pagination
            page={pagination.page}
            pageSize={pagination.pageSize}
            total={pagination.total}
            onPageChange={pagination.onPageChange}
            onPageSizeChange={pagination.onPageSizeChange}
            pageSizeOptions={pagination.pageSizeOptions}
          />
        </div>
      )}
    </div>
  )
}
