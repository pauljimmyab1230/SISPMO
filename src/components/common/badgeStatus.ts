export type BadgeTone = 'primary' | 'success' | 'warning' | 'danger' | 'neutral' | 'info'

export type BadgeStatus =
  | 'aprobado'
  | 'registrado'
  | 'priorizado'
  | 'descartado'
  | 'rechazado'
  | 'en_ejecucion'
  | 'en_formulacion'
  | 'en_progreso'
  | 'pendiente'
  | 'finalizado'
  | 'completado'
  | 'cerrado'
  | 'cancelado'
  | 'pausado'
  | 'programado'

export const statusTones: Record<BadgeStatus, BadgeTone> = {
  aprobado: 'success',
  registrado: 'info',
  priorizado: 'warning',
  descartado: 'danger',
  finalizado: 'success',
  completado: 'success',
  rechazado: 'danger',
  cancelado: 'danger',
  en_ejecucion: 'info',
  en_formulacion: 'info',
  en_progreso: 'info',
  pendiente: 'warning',
  pausado: 'neutral',
  cerrado: 'neutral',
  programado: 'neutral',
}

export const statusLabels: Record<BadgeStatus, string> = {
  aprobado: 'Aprobado',
  registrado: 'Registrado',
  priorizado: 'Priorizado',
  descartado: 'Descartado',
  rechazado: 'Rechazado',
  en_ejecucion: 'En ejecución',
  en_formulacion: 'En formulación',
  en_progreso: 'En progreso',
  pendiente: 'Pendiente',
  finalizado: 'Finalizado',
  completado: 'Completado',
  cerrado: 'Cerrado',
  cancelado: 'Cancelado',
  pausado: 'Pausado',
  programado: 'Programado',
}
