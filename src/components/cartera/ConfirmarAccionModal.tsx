import { Modal } from '@/components/common/Modal'
import { Button } from '@/components/common/Button'
import type { CarteraIniciativa } from '@/types'
import { carteraEstadoLabels } from '@/pages/cartera/carteraData'

export type CarteraAccion = 'priorizar' | 'aprobar' | 'descartar'

export interface ConfirmarAccionModalProps {
  accion: CarteraAccion | null
  iniciativa: CarteraIniciativa | null
  onClose: () => void
  onConfirm: (accion: CarteraAccion, iniciativa: CarteraIniciativa) => void
}

const copy: Record<
  CarteraAccion,
  { title: string; description: string; confirmLabel: string; variant: 'primary' | 'warning' | 'danger' }
> = {
  priorizar: {
    title: 'Priorizar iniciativa',
    description: 'La iniciativa pasará al estado Priorizado para su evaluación en la matriz de priorización.',
    confirmLabel: 'Priorizar',
    variant: 'warning',
  },
  aprobar: {
    title: 'Aprobar iniciativa',
    description: 'La iniciativa pasará al estado Aprobado y formará parte de la cartera aprobada.',
    confirmLabel: 'Aprobar',
    variant: 'primary',
  },
  descartar: {
    title: 'Descartar iniciativa',
    description: 'La iniciativa será marcada como Descartada y dejará de formar parte del proceso.',
    confirmLabel: 'Descartar',
    variant: 'danger',
  },
}

export function ConfirmarAccionModal({ accion, iniciativa, onClose, onConfirm }: ConfirmarAccionModalProps) {
  if (!accion || !iniciativa) return null
  const { title, description, confirmLabel, variant } = copy[accion]

  return (
    <Modal
      open
      onClose={onClose}
      title={title}
      description={`${iniciativa.codigo} · ${iniciativa.nombre}`}
      size="sm"
      footer={
        <>
          <Button variant="outline" onClick={onClose}>
            Cancelar
          </Button>
          <Button variant={variant} onClick={() => onConfirm(accion, iniciativa)}>
            {confirmLabel}
          </Button>
        </>
      }
    >
      <p className="text-sm leading-relaxed text-foreground/70">{description}</p>
      <p className="mt-3 text-xs text-foreground/50">
        Estado actual: <span className="font-medium text-foreground">{carteraEstadoLabels[iniciativa.estado]}</span>
      </p>
    </Modal>
  )
}
