import type { PriorizacionCriterios, ProjectPriority } from '@/types'
import { PRIORIDAD_ALTA_MIN, PRIORIDAD_MEDIA_MIN } from '@/types'

export function calcularPuntaje(criterios: PriorizacionCriterios): number {
  return (
    criterios.alineamiento +
    criterios.impacto +
    criterios.viabilidadTecnica +
    criterios.viabilidadFinanciera +
    criterios.riesgo
  )
}

export function calcularPrioridad(puntaje: number): ProjectPriority {
  if (puntaje >= PRIORIDAD_ALTA_MIN) return 'alta'
  if (puntaje >= PRIORIDAD_MEDIA_MIN) return 'media'
  return 'baja'
}

export const prioridadLabels: Record<ProjectPriority, string> = {
  alta: 'Alta',
  media: 'Media',
  baja: 'Baja',
}
