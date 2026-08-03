import type { Project, ProjectPriority, ProjectStatus } from '@/types'
import { Badge } from '@/components/common/Badge'
import { formatCurrency, formatDate } from '@/utils/format'

const statusLabel: Record<ProjectStatus, string> = {
  en_formulacion: 'En formulación',
  en_progreso: 'En progreso',
  completado: 'Completado',
  cerrado: 'Cerrado',
  pausado: 'Pausado',
  cancelado: 'Cancelado',
}

const statusTone: Record<ProjectStatus, 'success' | 'warning' | 'danger' | 'neutral' | 'info'> = {
  en_formulacion: 'info',
  en_progreso: 'warning',
  completado: 'success',
  cerrado: 'neutral',
  pausado: 'neutral',
  cancelado: 'danger',
}

const priorityTone: Record<ProjectPriority, 'danger' | 'warning' | 'neutral'> = {
  alta: 'danger',
  media: 'warning',
  baja: 'neutral',
}

export interface ProjectCardProps {
  project: Project
  onClick?: (project: Project) => void
}

export function ProjectCard({ project, onClick }: ProjectCardProps) {
  const progress = project.presupuesto
    ? Math.min(100, Math.round(((project.montoEjecutado ?? 0) / project.presupuesto) * 100))
    : 0

  return (
    <div
      className="cursor-pointer rounded-xl border border-foreground/10 bg-white p-5 shadow-sm transition-all hover:-translate-y-0.5 hover:border-primary/30 hover:shadow-md"
      onClick={() => onClick?.(project)}
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-xs font-medium text-primary">{project.codigo}</p>
          <h3 className="mt-1 text-sm font-semibold text-foreground">{project.nombre}</h3>
        </div>
        <Badge tone={statusTone[project.estado]}>{statusLabel[project.estado]}</Badge>
      </div>

      <div className="mt-4 space-y-2">
        <div className="flex items-center justify-between text-xs text-foreground/60">
          <span>Prioridad</span>
          <Badge tone={priorityTone[project.prioridad]} className="normal-case">
            {project.prioridad}
          </Badge>
        </div>
        <div className="flex items-center justify-between text-xs text-foreground/60">
          <span>Inicio</span>
          <span className="text-foreground">{formatDate(project.fechaInicio)}</span>
        </div>
        {project.presupuesto != null && (
          <div className="flex items-center justify-between text-xs text-foreground/60">
            <span>Presupuesto</span>
            <span className="font-medium text-foreground">{formatCurrency(project.presupuesto)}</span>
          </div>
        )}
      </div>

      {project.presupuesto != null && (
        <div className="mt-4">
          <div className="mb-1 flex items-center justify-between text-xs">
            <span className="text-foreground/60">Avance</span>
            <span className="font-medium text-primary">{progress}%</span>
          </div>
          <div className="h-2 overflow-hidden rounded-full bg-foreground/10">
            <div
              className="h-full rounded-full bg-primary transition-all"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      )}
    </div>
  )
}
