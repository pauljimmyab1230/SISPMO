import type { ProjectFilters, ProjectPriority, ProjectStatus } from '@/types'
import { Input } from '@/components/common/Input'

const statusOptions: Array<{ value: ProjectStatus | ''; label: string }> = [
  { value: '', label: 'Todos los estados' },
  { value: 'en_progreso', label: 'En progreso' },
  { value: 'completado', label: 'Completado' },
  { value: 'pausado', label: 'Pausado' },
  { value: 'cancelado', label: 'Cancelado' },
]

const priorityOptions: Array<{ value: ProjectPriority | ''; label: string }> = [
  { value: '', label: 'Todas las prioridades' },
  { value: 'alta', label: 'Alta' },
  { value: 'media', label: 'Media' },
  { value: 'baja', label: 'Baja' },
]

export interface ProjectFiltersProps {
  filters: ProjectFilters
  onChange: (filters: ProjectFilters) => void
  onReset: () => void
}

const selectClass =
  'h-10 rounded-lg border border-foreground/15 bg-white px-3 text-sm text-foreground transition-colors focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/30'

export function ProjectFilters({ filters, onChange, onReset }: ProjectFiltersProps) {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <div className="min-w-[220px] flex-1">
        <Input
          name="busqueda"
          placeholder="Buscar por nombre o código…"
          value={filters.busqueda ?? ''}
          onChange={(e) => onChange({ ...filters, busqueda: e.target.value })}
        />
      </div>
      <select
        className={selectClass}
        value={filters.estado ?? ''}
        onChange={(e) => onChange({ ...filters, estado: (e.target.value || undefined) as ProjectStatus | undefined })}
        aria-label="Filtrar por estado"
      >
        {statusOptions.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
      <select
        className={selectClass}
        value={filters.prioridad ?? ''}
        onChange={(e) => onChange({ ...filters, prioridad: (e.target.value || undefined) as ProjectPriority | undefined })}
        aria-label="Filtrar por prioridad"
      >
        {priorityOptions.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
      <button
        type="button"
        onClick={onReset}
        className="h-10 rounded-lg px-3 text-sm font-medium text-primary transition hover:bg-primary/5"
      >
        Limpiar
      </button>
    </div>
  )
}
