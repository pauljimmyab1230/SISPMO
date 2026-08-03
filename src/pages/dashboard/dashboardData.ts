import { AlertTriangle, FilePlus2, RefreshCw } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'

export interface MonthlyPoint {
  mes: string
  cantidad: number
}

export const monthlyEvolution: MonthlyPoint[] = [
  { mes: 'Ago', cantidad: 2 },
  { mes: 'Sep', cantidad: 3 },
  { mes: 'Oct', cantidad: 3 },
  { mes: 'Nov', cantidad: 4 },
  { mes: 'Dic', cantidad: 5 },
  { mes: 'Ene', cantidad: 5 },
  { mes: 'Feb', cantidad: 6 },
  { mes: 'Mar', cantidad: 7 },
  { mes: 'Abr', cantidad: 7 },
  { mes: 'May', cantidad: 8 },
  { mes: 'Jun', cantidad: 9 },
  { mes: 'Jul', cantidad: 10 },
]

export interface DashboardActivity {
  id: string
  type: 'nuevo' | 'cambio' | 'aprobacion'
  title: string
  description: string
  time: string
}

export const recentActivities: DashboardActivity[] = [
  {
    id: 'a1',
    type: 'nuevo',
    title: 'Nuevo proyecto registrado',
    description: 'Construcción de puente vehicular (P-02-005)',
    time: 'Hace 2 horas',
  },
  {
    id: 'a2',
    type: 'aprobacion',
    title: 'Aprobación pendiente',
    description: 'Rehabilitación de infraestructura educativa (P-02-004)',
    time: 'Hace 5 horas',
  },
  {
    id: 'a3',
    type: 'cambio',
    title: 'Cambio de estado',
    description: 'Pavimentación de vías urbanas pasó a pausado',
    time: 'Hace 1 día',
  },
  {
    id: 'a4',
    type: 'nuevo',
    title: 'Nuevo proyecto registrado',
    description: 'Ampliación de red de alcantarillado (P-02-010)',
    time: 'Hace 2 días',
  },
  {
    id: 'a5',
    type: 'aprobacion',
    title: 'Aprobación pendiente',
    description: 'Electrificación rural (P-02-006)',
    time: 'Hace 3 días',
  },
  {
    id: 'a6',
    type: 'cambio',
    title: 'Avance registrado',
    description: 'Agua potable alcanzó 41 % de ejecución',
    time: 'Hace 4 días',
  },
]

export const activityMeta: Record<
  DashboardActivity['type'],
  { label: string; icon: LucideIcon; iconClass: string }
> = {
  nuevo: { label: 'Nuevo', icon: FilePlus2, iconClass: 'bg-primary/10 text-primary' },
  cambio: { label: 'Cambio', icon: RefreshCw, iconClass: 'bg-sky-100 text-sky-600' },
  aprobacion: { label: 'Pendiente', icon: AlertTriangle, iconClass: 'bg-amber-100 text-amber-600' },
}
