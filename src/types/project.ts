export type ProjectStatus = 'en_formulacion' | 'en_progreso' | 'completado' | 'cerrado' | 'pausado' | 'cancelado'

export type ProjectType = 'fondo_concursable' | 'cooperacion' | 'interno' | 'licitacion'

export type ProjectPriority = 'alta' | 'media' | 'baja'

export interface Project {
  id: string
  codigo: string
  nombre: string
  descripcion?: string
  tipo: ProjectType
  estado: ProjectStatus
  prioridad: ProjectPriority
  fechaInicio: string
  fechaFin?: string
  presupuesto?: number
  montoEjecutado?: number
  responsable: string
  responsableId?: string
  createdAt: string
  updatedAt: string
}

export interface ProjectFilters {
  estado?: ProjectStatus
  prioridad?: ProjectPriority
  busqueda?: string
  page?: number
  pageSize?: number
}
