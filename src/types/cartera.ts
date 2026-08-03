import type { ProjectPriority, ProjectType } from './project'

export type CarteraEstado = 'registrado' | 'priorizado' | 'aprobado' | 'descartado'

export type CarteraPrioridad = ProjectPriority

export type FuenteFinanciamiento =
  | 'canon'
  | 'recursos_ordinarios'
  | 'recursos_directamente'
  | 'donaciones'
  | 'endeudamiento'

export interface CarteraIniciativa {
  id: string
  codigo: string
  nombre: string
  tipo: ProjectType
  fuente: FuenteFinanciamiento
  presupuesto: number
  estado: CarteraEstado
  prioridad: CarteraPrioridad
  problema: string
  descripcion: string
  objetivo: string
  beneficiarios: string
  fechaRegistro: string
}
