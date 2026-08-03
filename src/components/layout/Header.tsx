import { useEffect, useRef, useState } from 'react'
import { Bell, LogOut, Menu, Settings, User } from 'lucide-react'
import { useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '@/hooks/useAuth'
import { useToast } from '@/hooks/useToast'
import { getInitials } from '@/utils/format'
import { cn } from '@/utils/cn'
import { Breadcrumb } from '@/components/common/Breadcrumb'
import type { BreadcrumbItem } from '@/components/common/Breadcrumb'
import { findNavItem } from './navItems'

export interface HeaderProps {
  onMenuClick: () => void
}

function useModuleTitle(): string {
  const { pathname } = useLocation()
  return findNavItem(pathname)?.label ?? 'SISPMO'
}

function useBreadcrumbItems(): BreadcrumbItem[] {
  const { pathname } = useLocation()
  const items: BreadcrumbItem[] = []

  const isProjectDetail = /^\/proyectos\/[^/]+$/.test(pathname)
  if (isProjectDetail) {
    return [{ label: 'Proyectos', to: '/proyectos' }, { label: 'Detalle del proyecto' }]
  }

  const nav = findNavItem(pathname)
  if (nav) {
    items.push({ label: nav.label, to: nav.path !== '/dashboard' ? nav.path : undefined })
  }
  return items
}

export function Header({ onMenuClick }: HeaderProps) {
  const { user, logout } = useAuth()
  const toast = useToast()
  const navigate = useNavigate()
  const title = useModuleTitle()
  const breadcrumbs = useBreadcrumbItems()

  const [menuOpen, setMenuOpen] = useState(false)
  const menuRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setMenuOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const handleLogout = () => {
    logout()
    toast.success('Sesión cerrada correctamente')
    navigate('/login')
  }

  return (
    <header className="flex h-16 shrink-0 items-center justify-between gap-4 border-b border-foreground/10 bg-white px-4 sm:px-6">
      <div className="flex min-w-0 items-center gap-3">
        <button
          type="button"
          onClick={onMenuClick}
          className="rounded-lg p-2 text-foreground/60 transition hover:bg-foreground/5 hover:text-foreground lg:hidden"
          aria-label="Abrir menú"
        >
          <Menu className="h-6 w-6" />
        </button>
        <div className="min-w-0">
          <h1 className="truncate text-lg font-semibold text-foreground sm:text-xl">{title}</h1>
          <Breadcrumb items={breadcrumbs} className="hidden sm:flex" />
        </div>
      </div>

      <div className="flex shrink-0 items-center gap-4">
        <button
          type="button"
          className="relative rounded-lg p-2 text-foreground/60 transition hover:bg-foreground/5 hover:text-foreground"
          aria-label="Notificaciones"
        >
          <Bell className="h-6 w-6" />
          <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-accent ring-2 ring-white" />
        </button>

        <div className="relative" ref={menuRef}>
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="flex items-center gap-2.5 rounded-lg p-1.5 transition hover:bg-foreground/5"
            aria-haspopup="menu"
            aria-expanded={menuOpen}
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-primary text-sm font-semibold text-white">
              {user ? getInitials(user.nombre, user.apellido) : 'U'}
            </span>
            <span className="hidden text-left sm:block">
              <span className="block max-w-[160px] truncate text-sm font-medium text-foreground">
                {user ? `${user.nombre} ${user.apellido}` : 'Usuario'}
              </span>
              <span className="block text-xs capitalize text-foreground/50">{user?.rol ?? '—'}</span>
            </span>
          </button>

          <div
            role="menu"
            className={cn(
              'absolute right-0 top-full z-50 mt-2 w-56 overflow-hidden rounded-xl border border-foreground/10 bg-white shadow-lg',
              !menuOpen && 'hidden',
            )}
          >
            <div className="border-b border-foreground/10 px-4 py-3">
              <p className="truncate text-sm font-medium text-foreground">
                {user ? `${user.nombre} ${user.apellido}` : 'Usuario'}
              </p>
              <p className="truncate text-xs text-foreground/50">{user?.email ?? '—'}</p>
            </div>
            <div className="p-1.5">
              <button
                type="button"
                role="menuitem"
                onClick={() => {
                  setMenuOpen(false)
                  navigate('/configuracion')
                }}
                className="flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-sm text-foreground/80 transition hover:bg-foreground/5"
              >
                <User className="h-4 w-4" />
                Mi perfil
              </button>
              <button
                type="button"
                role="menuitem"
                onClick={() => {
                  setMenuOpen(false)
                  navigate('/configuracion')
                }}
                className="flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-sm text-foreground/80 transition hover:bg-foreground/5"
              >
                <Settings className="h-4 w-4" />
                Configuración
              </button>
              <button
                type="button"
                role="menuitem"
                onClick={handleLogout}
                className="flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-sm text-red-600 transition hover:bg-red-50"
              >
                <LogOut className="h-4 w-4" />
                Cerrar sesión
              </button>
            </div>
          </div>
        </div>
      </div>
    </header>
  )
}
