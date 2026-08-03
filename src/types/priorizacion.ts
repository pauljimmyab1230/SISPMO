import type { ProjectPriority } from './project'

export type PriorizacionCriterioKey =
  | 'alineamiento'
  | 'impacto'
  | 'viabilidadTecnica'
  | 'viabilidadFinanciera'
  | 'riesgo'

export interface PriorizacionCriterios {
  alineamiento: number
  impacto: number
  viabilidadTecnica: number
  viabilidadFinanciera: number
  riesgo: number
}

export interface PriorizacionItem extends PriorizacionCriterios {
  proyectoId: string
  puntaje: number
  prioridad: ProjectPriority
}

export const SCORE_MIN = 1
export const SCORE_MAX = 5

export const PRIORIDAD_ALTA_MIN = 20
export const PRIORIDAD_MEDIA_MIN = 15
