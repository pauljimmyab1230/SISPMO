import { FolderKanban, FolderOpen, LayoutDashboard, Scale, Settings, ShoppingCart, Wallet } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'

export interface NavItem {
  path: string
  label: string
  icon: LucideIcon
  badge?: string
}

export const navItems: NavItem[] = [
  { path: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { path: '/cartera', label: 'Cartera', icon: Wallet, badge: 'P-01' },
  { path: '/proyectos', label: 'Proyectos', icon: FolderKanban, badge: 'P-02' },
  { path: '/licitaciones', label: 'Licitaciones', icon: Scale, badge: 'P-03' },
  { path: '/adquisiciones', label: 'Adquisiciones', icon: ShoppingCart, badge: 'P-05' },
  { path: '/documentos', label: 'Documentos', icon: FolderOpen },
  { path: '/configuracion', label: 'Configuración', icon: Settings },
]

export function findNavItem(pathname: string): NavItem | undefined {
  return navItems.find((item) => pathname.startsWith(item.path))
}
