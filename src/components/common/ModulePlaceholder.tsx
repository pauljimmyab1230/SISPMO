import type { ReactNode } from 'react'
import { PageHeader } from './PageHeader'
import { Badge } from './Badge'

export interface ModulePlaceholderProps {
  title: string
  codigo?: string
  description: string
  icon?: ReactNode
  actions?: ReactNode
}

export function ModulePlaceholder({ title, codigo, description, icon, actions }: ModulePlaceholderProps) {
  return (
    <>
      <PageHeader
        title={title}
        description={description}
        actions={actions}
      />
      <div className="flex flex-col items-center justify-center rounded-xl border-2 border-dashed border-foreground/15 bg-white/50 py-24 text-center">
        <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/10 text-primary">
          {icon ?? (
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="h-8 w-8">
              <path strokeLinecap="round" strokeLinejoin="round" d="M21 7.5l-9-5.25L3 7.5m18 0-9 5.25m9-5.25v9l-9 5.25M3 7.5l9 5.25M3 7.5v9l9 5.25m0-9v9" />
            </svg>
          )}
        </div>
        <h3 className="mt-4 text-lg font-semibold text-foreground">{title}</h3>
        {codigo && <Badge tone="primary" className="mt-2">{codigo}</Badge>}
        <p className="mt-3 max-w-md text-sm text-foreground/60">{description}</p>
        <p className="mt-6 rounded-lg bg-primary/5 px-4 py-2 text-xs font-medium text-primary">
          Módulo en implementación
        </p>
      </div>
    </>
  )
}
