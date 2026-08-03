import { useEffect, useState } from 'react'
import { Modal } from '@/components/common/Modal'
import { Button } from '@/components/common/Button'
import { InputField } from '@/components/common/InputField'
import { SelectField } from '@/components/common/SelectField'
import { TextAreaField } from '@/components/common/TextAreaField'
import type { CarteraIniciativa, FuenteFinanciamiento, ProjectType } from '@/types'
import { fuenteLabels, tipoLabels } from '@/pages/cartera/carteraData'

export interface IniciativaFormData {
  nombre: string
  tipo: ProjectType
  fuente: FuenteFinanciamiento
  presupuesto: number
  problema: string
  objetivo: string
  descripcion: string
  beneficiarios: string
}

export interface FichaIniciativaModalProps {
  open: boolean
  onClose: () => void
  onSave: (data: IniciativaFormData) => void
  iniciativa?: CarteraIniciativa
}

const DEFAULT_FORM: IniciativaFormData = {
  nombre: '',
  tipo: 'interno',
  fuente: 'recursos_ordinarios',
  presupuesto: 0,
  problema: '',
  objetivo: '',
  descripcion: '',
  beneficiarios: '',
}

function toFormData(iniciativa?: CarteraIniciativa): IniciativaFormData {
  if (!iniciativa) return { ...DEFAULT_FORM }
  return {
    nombre: iniciativa.nombre,
    tipo: iniciativa.tipo,
    fuente: iniciativa.fuente,
    presupuesto: iniciativa.presupuesto,
    problema: iniciativa.problema ?? '',
    objetivo: iniciativa.objetivo ?? '',
    descripcion: iniciativa.descripcion ?? '',
    beneficiarios: iniciativa.beneficiarios ?? '',
  }
}

const tipoOptions = (Object.keys(tipoLabels) as ProjectType[]).map((tipo) => ({
  value: tipo,
  label: tipoLabels[tipo],
}))

const fuenteOptions = (Object.keys(fuenteLabels) as FuenteFinanciamiento[]).map((fuente) => ({
  value: fuente,
  label: fuenteLabels[fuente],
}))

export function FichaIniciativaModal({ open, onClose, onSave, iniciativa }: FichaIniciativaModalProps) {
  const isEdit = Boolean(iniciativa)
  const [form, setForm] = useState<IniciativaFormData>(toFormData(iniciativa))
  const [errors, setErrors] = useState<Record<string, string>>({})

  useEffect(() => {
    if (!open) return
    setForm(toFormData(iniciativa))
    setErrors({})
  }, [open, iniciativa])

  const setField = <K extends keyof IniciativaFormData>(key: K, value: IniciativaFormData[K]) => {
    setForm((prev) => ({ ...prev, [key]: value }))
    setErrors((prev) => {
      if (!prev[key]) return prev
      const next = { ...prev }
      delete next[key]
      return next
    })
  }

  const validate = (): boolean => {
    const next: Record<string, string> = {}
    if (!form.nombre.trim()) next.nombre = 'El nombre de la iniciativa es obligatorio'
    if (!form.tipo) next.tipo = 'Seleccione un tipo'
    if (!form.fuente) next.fuente = 'Seleccione la fuente de financiamiento'
    if (form.presupuesto <= 0) next.presupuesto = 'Ingrese un presupuesto estimado mayor a 0'
    setErrors(next)
    return Object.keys(next).length === 0
  }

  const handleSave = () => {
    if (!validate()) return
    onSave({
      ...form,
      nombre: form.nombre.trim(),
      problema: form.problema.trim(),
      objetivo: form.objetivo.trim(),
      descripcion: form.descripcion.trim(),
      beneficiarios: form.beneficiarios.trim(),
    })
  }

  return (
    <Modal
      open={open}
      onClose={onClose}
      title={isEdit ? 'Editar iniciativa' : 'Nueva iniciativa'}
      description="Registro preliminar de una iniciativa de inversión (F-20)"
      size="lg"
      footer={
        <>
          <Button variant="outline" onClick={onClose}>
            Cancelar
          </Button>
          <Button onClick={handleSave}>{isEdit ? 'Guardar cambios' : 'Registrar iniciativa'}</Button>
        </>
      }
    >
      <div className="space-y-6">
        <section className="space-y-4">
          <h4 className="text-sm font-semibold uppercase tracking-wide text-primary">Datos generales</h4>
          <InputField
            name="nombre"
            label="Nombre de la iniciativa"
            placeholder="Ej. Sistema de riego en la comunidad de Huallanca"
            value={form.nombre}
            onChange={(e) => setField('nombre', e.target.value)}
            error={errors.nombre}
          />
          <div className="grid gap-4 sm:grid-cols-2">
            <SelectField
              name="tipo"
              label="Tipo"
              value={form.tipo}
              options={tipoOptions}
              onChange={(e) => setField('tipo', e.target.value as ProjectType)}
              error={errors.tipo}
            />
            <SelectField
              name="fuente"
              label="Fuente de financiamiento"
              value={form.fuente}
              options={fuenteOptions}
              onChange={(e) => setField('fuente', e.target.value as FuenteFinanciamiento)}
              error={errors.fuente}
            />
          </div>
          <InputField
            name="presupuesto"
            label="Presupuesto estimado (S/)"
            type="number"
            min={0}
            value={form.presupuesto}
            onChange={(e) => setField('presupuesto', Number(e.target.value))}
            error={errors.presupuesto}
            hint="Monto referencial preliminar de la iniciativa"
          />
        </section>

        <section className="space-y-4">
          <h4 className="text-sm font-semibold uppercase tracking-wide text-primary">Problema / oportunidad</h4>
          <TextAreaField
            name="problema"
            label="Problema / oportunidad"
            placeholder="Describa la problemática u oportunidad que justifica la iniciativa"
            rows={3}
            value={form.problema}
            onChange={(e) => setField('problema', e.target.value)}
          />
          <TextAreaField
            name="objetivo"
            label="Objetivo preliminar"
            placeholder="Indique el fin o propósito esperado de la iniciativa"
            rows={3}
            value={form.objetivo}
            onChange={(e) => setField('objetivo', e.target.value)}
          />
        </section>

        <section className="space-y-4">
          <h4 className="text-sm font-semibold uppercase tracking-wide text-primary">Descripción preliminar</h4>
          <TextAreaField
            name="descripcion"
            label="Descripción de la iniciativa"
            placeholder="Detalle las principales acciones, componentes o intervenciones previstas"
            rows={4}
            value={form.descripcion}
            onChange={(e) => setField('descripcion', e.target.value)}
          />
          <InputField
            name="beneficiarios"
            label="Beneficiarios"
            placeholder="Ej. 1,200 familias dedicadas a la agricultura familiar"
            value={form.beneficiarios}
            onChange={(e) => setField('beneficiarios', e.target.value)}
          />
        </section>
      </div>
    </Modal>
  )
}
