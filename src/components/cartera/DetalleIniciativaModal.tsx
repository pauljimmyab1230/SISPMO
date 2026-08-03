import { Modal } from '@/components/common/Modal'
import { Badge } from '@/components/common/Badge'
import type { CarteraIniciativa } from '@/types'
import { formatCurrency, formatDate } from '@/utils/format'
import {
  carteraEstadoLabels,
  carteraPrioridadLabels,
  fuenteLabels,
  tipoLabels,
} from '@/pages/cartera/carteraData'

export interface DetalleIniciativaModalProps {
  iniciativa: CarteraIniciativa | null
  onClose: () => void
}

function Field({ label, value }: { label: string; value?: string }) {
  return (
    <div>
      <p className="text-xs font-medium uppercase tracking-wide text-foreground/50">{label}</p>
      <p className="mt-1 text-sm text-foreground">{value || '—'}</p>
    </div>
  )
}

export function DetalleIniciativaModal({ iniciativa, onClose }: DetalleIniciativaModalProps) {
  return (
    <Modal
      open={Boolean(iniciativa)}
      onClose={onClose}
      title="Detalle de la iniciativa"
      description={iniciativa ? iniciativa.codigo : undefined}
      size="lg"
      footer={
        <button
          type="button"
          onClick={onClose}
          className="inline-flex h-10 items-center justify-center rounded-lg border border-primary/40 bg-transparent px-4 text-sm font-medium text-primary transition hover:bg-primary/5"
        >
          Cerrar
        </button>
      }
    >
      {iniciativa && (
        <div className="space-y-6">
          <div>
            <h4 className="text-base font-semibold text-foreground">{iniciativa.nombre}</h4>
            <div className="mt-2 flex flex-wrap items-center gap-2">
              <Badge status={iniciativa.estado}>{carteraEstadoLabels[iniciativa.estado]}</Badge>
              <Badge tone="neutral">{tipoLabels[iniciativa.tipo]}</Badge>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Código" value={iniciativa.codigo} />
            <Field label="Prioridad" value={carteraPrioridadLabels[iniciativa.prioridad]} />
            <Field label="Fuente de financiamiento" value={fuenteLabels[iniciativa.fuente]} />
            <Field label="Presupuesto estimado" value={formatCurrency(iniciativa.presupuesto)} />
            <Field label="Fecha de registro" value={formatDate(iniciativa.fechaRegistro)} />
            <Field label="Beneficiarios" value={iniciativa.beneficiarios} />
          </div>

          <div className="space-y-4 border-t border-foreground/10 pt-4">
            <Field label="Problema / oportunidad" value={iniciativa.problema} />
            <Field label="Objetivo preliminar" value={iniciativa.objetivo} />
            <Field label="Descripción preliminar" value={iniciativa.descripcion} />
          </div>
        </div>
      )}
    </Modal>
  )
}
