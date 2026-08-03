import { ArrowLeft } from 'lucide-react'
import { Link, Navigate, useParams } from 'react-router-dom'
import { Button } from '@/components/common/Button'
import { Card } from '@/components/common/Card'
import { Badge } from '@/components/common/Badge'
import { formatCurrency, formatDate } from '@/utils/format'
import { getProjectById, projectTypeLabels } from './proyectosData'
import type { ProjectPriority, ProjectStatus } from '@/types'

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

const priorityLabel: Record<ProjectPriority, string> = {
  alta: 'Alta',
  media: 'Media',
  baja: 'Baja',
}

export function ProyectoDetallePage() {
  const { id } = useParams<{ id: string }>()
  const project = id ? getProjectById(id) : undefined

  if (!project) {
    return <Navigate to="/proyectos" replace />
  }

  const progress = project.presupuesto
    ? Math.min(100, Math.round(((project.montoEjecutado ?? 0) / project.presupuesto) * 100))
    : 0

  const details: Array<{ label: string; value: string }> = [
    { label: 'Código', value: project.codigo },
    { label: 'Tipo', value: projectTypeLabels[project.tipo] },
    { label: 'Responsable', value: project.responsable },
    { label: 'Fecha de inicio', value: formatDate(project.fechaInicio) },
    { label: 'Fecha de fin', value: formatDate(project.fechaFin) },
    { label: 'Presupuesto', value: formatCurrency(project.presupuesto) },
    { label: 'Monto ejecutado', value: formatCurrency(project.montoEjecutado) },
  ]

  return (
    <>
      <div className="mb-6">
        <Link
          to="/proyectos"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-primary transition hover:underline"
        >
          <ArrowLeft className="h-4 w-4" />
          Volver a proyectos
        </Link>
      </div>

      <Card
        title={project.nombre}
        description={project.codigo}
        actions={
          <>
            <Badge tone={statusTone[project.estado]}>{statusLabel[project.estado]}</Badge>
            <Badge tone="neutral">Prioridad {priorityLabel[project.prioridad]}</Badge>
          </>
        }
        footer={
          <>
            <Button variant="secondary">Editar</Button>
            <Button>Registrar avance</Button>
          </>
        }
      >
        {project.descripcion && (
          <p className="mb-6 text-sm text-foreground/60">{project.descripcion}</p>
        )}

        <div className="mb-6">
          <div className="mb-1.5 flex items-center justify-between text-sm">
            <span className="text-foreground/60">Avance del proyecto</span>
            <span className="font-medium text-primary">{progress}%</span>
          </div>
          <div className="h-2.5 overflow-hidden rounded-full bg-foreground/10">
            <div
              className="h-full rounded-full bg-primary transition-all"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        <dl className="grid gap-4 text-sm sm:grid-cols-2 lg:grid-cols-3">
          {details.map((detail) => (
            <div key={detail.label} className="rounded-lg border border-foreground/10 bg-background/50 px-4 py-3">
              <dt className="text-xs text-foreground/50">{detail.label}</dt>
              <dd className="mt-0.5 font-medium text-foreground">{detail.value}</dd>
            </div>
          ))}
        </dl>
      </Card>
    </>
  )
}
