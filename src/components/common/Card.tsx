import type { HTMLAttributes, ReactNode } from 'react'
import { cn } from '@/utils/cn'

export interface CardProps extends HTMLAttributes<HTMLDivElement> {
  title?: string
  description?: string
  actions?: ReactNode
  footer?: ReactNode
  children: ReactNode
}

export function Card({ title, description, actions, footer, children, className, ...props }: CardProps) {
  return (
    <div
      className={cn('overflow-hidden rounded-xl border border-foreground/10 bg-white shadow-sm', className)}
      {...props}
    >
      {(title || actions) && (
        <CardHeader title={title} description={description} actions={actions} />
      )}
      <CardBody>{children}</CardBody>
      {footer && <CardFooter>{footer}</CardFooter>}
    </div>
  )
}

export interface CardHeaderProps {
  title?: string
  description?: string
  actions?: ReactNode
  className?: string
}

export function CardHeader({ title, description, actions, className }: CardHeaderProps) {
  return (
    <div
      className={cn(
        'flex items-start justify-between gap-4 border-b border-foreground/10 px-5 py-4',
        className,
      )}
    >
      <div>
        {title && <h3 className="text-base font-semibold text-foreground">{title}</h3>}
        {description && <p className="mt-0.5 text-sm text-foreground/60">{description}</p>}
      </div>
      {actions && <div className="flex shrink-0 items-center gap-2">{actions}</div>}
    </div>
  )
}

export interface CardBodyProps {
  children: ReactNode
  className?: string
}

export function CardBody({ children, className }: CardBodyProps) {
  return <div className={cn('p-5', className)}>{children}</div>
}

export interface CardFooterProps {
  children: ReactNode
  className?: string
}

export function CardFooter({ children, className }: CardFooterProps) {
  return (
    <div
      className={cn(
        'flex items-center justify-end gap-3 border-t border-foreground/10 bg-background/50 px-5 py-4',
        className,
      )}
    >
      {children}
    </div>
  )
}
