import { useEffect, useMemo, useState } from 'react'
import { Modal } from '@/components/common/Modal'
import { Button } from '@/components/common/Button'
import { SelectField } from '@/components/common/SelectField'
import { Badge } from '@/components/common/Badge'
import { useToast } from '@/hooks/useToast'
import { priorizacionService } from '@/services/priorizacionService'
import { calcularPuntaje, calcularPrioridad, prioridadLabels } from '@/utils/priorizacion'
import type { PriorizacionCriterioKey, PriorizacionCriterios, PriorizacionItem } from '@/types'
import type { Project, ProjectPriority } from '@/types'
import { SCORE_MAX, SCORE_MIN } from '@/types'

export interface PriorizacionModalProps {
  open: boolean
  projects: Project[]
  onClose: () => void
  onSaved?: () => void
}

const scoreOptions = Array.from({ length: SCORE_MAX - SCORE_MIN + 1 }, (_, index) => {
  const value = index + SCORE_MIN
  return { value: String(value), label: String(value) }
})

const criterioConfig: Array<{ key: PriorizacionCriterioKey; label: string; range: string }> = [
  { key: 'alineamiento', label: 'Alineamiento', range: '1-5' },
  { key: 'impacto', label: 'Impacto', range: '1-5' },
  { key: 'viabilidadTecnica', label: 'Viabilidad Técnica', range: '1-5' },
  { key: 'viabilidadFinanciera', label: 'Viabilidad Financiera', range: '1-5' },
  { key: 'riesgo', label: 'Riesgo', range: '5-1' },
]

const DEFAULT_SCORES: PriorizacionCriterios = {
  alineamiento: 3,
  impacto: 3,
  viabilidadTecnica: 3,
  viabilidadFinanciera: 3,
  riesgo: 3,
}

const prioridadTone: Record<ProjectPriority, 'danger' | 'warning' | 'success'> = {
  alta: 'danger',
  media: 'warning',
  baja: 'success',
}

const prioridadOrder: ProjectPriority[] = ['alta', 'media', 'baja']

export function PriorizacionModal({ open, projects, onClose, onSaved }: PriorizacionModalProps) {
  const toast = useToast()
  const [scores, setScores] = useState<Record<string, PriorizacionCriterios>>({})
  const [loading, setLoading] = useState(false)
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    if (!open) return

    let cancelled = false
    setLoading(true)

    const initial: Record<string, PriorizacionCriterios> = {}
    for (const project of projects) {
      initial[project.id] = { ...DEFAULT_SCORES }
    }

    priorizacionService
      .getPriorizacion()
      .then((items) => {
        if (cancelled) return
        const loaded = { ...initial }
        for (const item of items) {
          if (!loaded[item.proyectoId]) continue
          loaded[item.proyectoId] = {
            alineamiento: item.alineamiento,
            impacto: item.impacto,
            viabilidadTecnica: item.viabilidadTecnica,
            viabilidadFinanciera: item.viabilidadFinanciera,
            riesgo: item.riesgo,
          }
        }
        setScores(loaded)
      })
      .catch(() => {
        if (!cancelled) setScores(initial)
      })
      .finally(() => {
        if (!cancelled) setLoading(false)
      })

    return () => {
      cancelled = true
    }
  }, [open, projects])

  const rows = useMemo(() => {
    return projects.map((project) => {
      const criterios = scores[project.id] ?? DEFAULT_SCORES
      const puntaje = calcularPuntaje(criterios)
      const prioridad = calcularPrioridad(puntaje)
      return { project, criterios, puntaje, prioridad }
    })
  }, [projects, scores])

  const summary = useMemo(() => {
    const distribution: Record<ProjectPriority, number> = { alta: 0, media: 0, baja: 0 }
    for (const row of rows) distribution[row.prioridad] += 1
    return { total: rows.length, distribution }
  }, [rows])

  const handleScoreChange = (projectId: string, key: PriorizacionCriterioKey, value: string) => {
    setScores((prev) => ({
      ...prev,
      [projectId]: {
        ...(prev[projectId] ?? DEFAULT_SCORES),
        [key]: Number(value),
      },
    }))
  }

  const handleSave = async () => {
    setSaving(true)
    try {
      const items: PriorizacionItem[] = rows.map((row) => ({
        proyectoId: row.project.id,
        alineamiento: row.criterios.alineamiento,
        impacto: row.criterios.impacto,
        viabilidadTecnica: row.criterios.viabilidadTecnica,
        viabilidadFinanciera: row.criterios.viabilidadFinanciera,
        riesgo: row.criterios.riesgo,
        puntaje: row.puntaje,
        prioridad: row.prioridad,
      }))
      await priorizacionService.savePriorizacion(items)
      toast.success('Priorización guardada', 'La matriz de priorización se actualizó correctamente')
      onSaved?.()
      onClose()
    } catch {
      toast.error('No se pudo guardar la priorización', 'Error de conexión')
    } finally {
      setSaving(false)
    }
  }

  return (
    <Modal
      open={open}
      onClose={onClose}
      title="Priorización de Proyectos"
      description="Evalúe cada proyecto asignando puntajes del 1 al 5 por criterio"
      size="xl"
      footer={
        <>
          <Button variant="outline" onClick={onClose} disabled={saving}>
            Cancelar
          </Button>
          <Button onClick={handleSave} loading={saving}>
            Guardar priorización
          </Button>
        </>
      }
    >
      {loading ? (
        <div className="flex h-40 items-center justify-center text-sm text-foreground/50">
          Cargando priorización…
        </div>
      ) : (
        <div className="space-y-4">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[940px] divide-y divide-foreground/10">
              <thead>
                <tr className="bg-background">
                  <th
                    scope="col"
                    className="whitespace-nowrap px-3 py-3 text-left text-xs font-semibold uppercase tracking-wide text-foreground/60"
                  >
                    Código
                  </th>
                  <th
                    scope="col"
                    className="whitespace-nowrap px-3 py-3 text-left text-xs font-semibold uppercase tracking-wide text-foreground/60"
                  >
                    Proyecto
                  </th>
                  {criterioConfig.map((criterio) => (
                    <th
                      key={criterio.key}
                      scope="col"
                      className="whitespace-nowrap px-3 py-3 text-center text-xs font-semibold uppercase tracking-wide text-foreground/60"
                    >
                      {criterio.label}
                      <span className="block text-[10px] font-normal normal-case text-foreground/40">
                        {criterio.key === 'riesgo' ? '5-1 (inverso)' : `(${criterio.range})`}
                      </span>
                    </th>
                  ))}
                  <th
                    scope="col"
                    className="whitespace-nowrap px-3 py-3 text-center text-xs font-semibold uppercase tracking-wide text-foreground/60"
                  >
                    Puntaje
                  </th>
                  <th
                    scope="col"
                    className="whitespace-nowrap px-3 py-3 text-center text-xs font-semibold uppercase tracking-wide text-foreground/60"
                  >
                    Prioridad
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-foreground/5 bg-white">
                {rows.map((row) => (
                  <tr key={row.project.id} className="transition-colors hover:bg-primary/5">
                    <td className="whitespace-nowrap px-3 py-2.5 text-sm font-medium text-primary">
                      {row.project.codigo}
                    </td>
                    <td className="max-w-[240px] truncate px-3 py-2.5 text-sm text-foreground">
                      <span title={row.project.nombre}>{row.project.nombre}</span>
                    </td>
                    {criterioConfig.map((criterio) => (
                      <td key={criterio.key} className="px-3 py-2.5 text-center">
                        <SelectField
                          name={`${row.project.id}-${criterio.key}`}
                          aria-label={`${criterio.label} de ${row.project.nombre}`}
                          value={String(row.criterios[criterio.key])}
                          options={scoreOptions}
                          onChange={(e) => handleScoreChange(row.project.id, criterio.key, e.target.value)}
                          className="h-9 w-14 text-center [&+span]:hidden"
                          style={{ paddingLeft: 0, paddingRight: 0 }}
                        />
                      </td>
                    ))}
                    <td className="whitespace-nowrap px-3 py-2.5 text-center text-sm font-semibold text-primary">
                      {row.puntaje}
                    </td>
                    <td className="whitespace-nowrap px-3 py-2.5 text-center">
                      <Badge tone={prioridadTone[row.prioridad]}>{prioridadLabels[row.prioridad]}</Badge>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="rounded-lg border border-foreground/10 bg-background/50 p-4">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-6">
                <div>
                  <p className="text-xs uppercase tracking-wide text-foreground/50">Total de proyectos</p>
                  <p className="mt-0.5 text-xl font-semibold text-foreground">{summary.total}</p>
                </div>
                <div className="h-9 w-px bg-foreground/10" />
                <div className="flex items-center gap-3">
                  {prioridadOrder.map((prioridad) => (
                    <div key={prioridad} className="flex items-center gap-2">
                      <Badge tone={prioridadTone[prioridad]}>
                        {prioridadLabels[prioridad]}
                      </Badge>
                      <span className="text-sm font-medium text-foreground">
                        {summary.distribution[prioridad]}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <p className="text-xs leading-relaxed text-foreground/50">
            Alineamiento, Impacto, Viabilidad Técnica y Viabilidad Financiera: 1 = Bajo, 5 = Alto ·
            Riesgo: 1 = Alto, 5 = Bajo. Puntaje = suma de los 5 criterios · Prioridad: 20-25 = Alta,
            15-19 = Media, menos de 15 = Baja.
          </p>
        </div>
      )}
    </Modal>
  )
}
