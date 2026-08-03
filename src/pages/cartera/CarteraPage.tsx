import { useMemo, useState } from 'react'
import { CheckCircle2, Eye, ListChecks, Pencil, Plus, Trash2 } from 'lucide-react'
import { PageHeader } from '@/components/common/PageHeader'
import { Card } from '@/components/common/Card'
import { Badge } from '@/components/common/Badge'
import { Button } from '@/components/common/Button'
import { SearchBar } from '@/components/common/SearchBar'
import { SelectField } from '@/components/common/SelectField'
import { Table } from '@/components/common/Table'
import type { Column, SortDirection } from '@/components/common/Table'
import { useToast } from '@/hooks/useToast'
import { formatCurrency } from '@/utils/format'
import type { CarteraEstado, CarteraIniciativa, CarteraPrioridad, FuenteFinanciamiento, ProjectType } from '@/types'
import { mockProjects } from '@/pages/proyectos/proyectosData'
import { PriorizacionModal } from '@/components/cartera/PriorizacionModal'
import { FichaIniciativaModal } from '@/components/cartera/FichaIniciativaModal'
import type { IniciativaFormData } from '@/components/cartera/FichaIniciativaModal'
import { DetalleIniciativaModal } from '@/components/cartera/DetalleIniciativaModal'
import { ConfirmarAccionModal } from '@/components/cartera/ConfirmarAccionModal'
import type { CarteraAccion } from '@/components/cartera/ConfirmarAccionModal'
import {
  carteraEstadoLabels,
  carteraPrioridadLabels,
  carteraPrioridadTones,
  fuenteLabels,
  mockIniciativas,
  tipoLabels,
} from './carteraData'

const carteraEstadoOrder: Record<CarteraEstado, number> = {
  registrado: 0,
  priorizado: 1,
  aprobado: 2,
  descartado: 3,
}

const prioridadOrder: Record<CarteraPrioridad, number> = {
  alta: 3,
  media: 2,
  baja: 1,
}

const estadoOptions = (Object.keys(carteraEstadoLabels) as CarteraEstado[]).map((estado) => ({
  value: estado,
  label: carteraEstadoLabels[estado],
}))

const tipoOptions = (Object.keys(tipoLabels) as ProjectType[]).map((tipo) => ({
  value: tipo,
  label: tipoLabels[tipo],
}))

const fuenteOptions = (Object.keys(fuenteLabels) as FuenteFinanciamiento[]).map((fuente) => ({
  value: fuente,
  label: fuenteLabels[fuente],
}))

export function CarteraPage() {
  const toast = useToast()

  const [iniciativas, setIniciativas] = useState<CarteraIniciativa[]>(mockIniciativas)
  const [search, setSearch] = useState('')
  const [filtroTipo, setFiltroTipo] = useState('')
  const [filtroEstado, setFiltroEstado] = useState('')
  const [filtroFuente, setFiltroFuente] = useState('')
  const [sortBy, setSortBy] = useState('codigo')
  const [sortDir, setSortDir] = useState<SortDirection>('asc')
  const [page, setPage] = useState(1)
  const [pageSize, setPageSize] = useState(10)

  const [fichaOpen, setFichaOpen] = useState(false)
  const [editingIniciativa, setEditingIniciativa] = useState<CarteraIniciativa | undefined>()
  const [detalle, setDetalle] = useState<CarteraIniciativa | null>(null)
  const [priorizacionOpen, setPriorizacionOpen] = useState(false)
  const [accionConfirm, setAccionConfirm] = useState<CarteraAccion | null>(null)
  const [iniciativaAccion, setIniciativaAccion] = useState<CarteraIniciativa | null>(null)

  const hasFilters = Boolean(search || filtroTipo || filtroEstado || filtroFuente)

  const filtered = useMemo(() => {
    const query = search.trim().toLowerCase()
    return iniciativas.filter(
      (iniciativa) =>
        (!query ||
          iniciativa.nombre.toLowerCase().includes(query) ||
          iniciativa.codigo.toLowerCase().includes(query)) &&
        (!filtroTipo || iniciativa.tipo === filtroTipo) &&
        (!filtroEstado || iniciativa.estado === filtroEstado) &&
        (!filtroFuente || iniciativa.fuente === filtroFuente),
    )
  }, [iniciativas, search, filtroTipo, filtroEstado, filtroFuente])

  const sorted = useMemo(() => {
    const list = [...filtered]
    const dir = sortDir === 'asc' ? 1 : -1
    switch (sortBy) {
      case 'codigo':
        list.sort((a, b) => a.codigo.localeCompare(b.codigo) * dir)
        break
      case 'nombre':
        list.sort((a, b) => a.nombre.localeCompare(b.nombre) * dir)
        break
      case 'tipo':
        list.sort((a, b) => tipoLabels[a.tipo].localeCompare(tipoLabels[b.tipo]) * dir)
        break
      case 'fuente':
        list.sort((a, b) => fuenteLabels[a.fuente].localeCompare(fuenteLabels[b.fuente]) * dir)
        break
      case 'presupuesto':
        list.sort((a, b) => (a.presupuesto - b.presupuesto) * dir)
        break
      case 'estado':
        list.sort((a, b) => (carteraEstadoOrder[a.estado] - carteraEstadoOrder[b.estado]) * dir)
        break
      case 'prioridad':
        list.sort((a, b) => (prioridadOrder[a.prioridad] - prioridadOrder[b.prioridad]) * dir)
        break
    }
    return list
  }, [filtered, sortBy, sortDir])

  const pageCount = Math.max(1, Math.ceil(sorted.length / pageSize))
  const safePage = Math.min(page, pageCount)
  const pageData = sorted.slice((safePage - 1) * pageSize, safePage * pageSize)

  const resetFilters = () => {
    setSearch('')
    setFiltroTipo('')
    setFiltroEstado('')
    setFiltroFuente('')
    setPage(1)
  }

  const handleSortChange = (key: string, dir: SortDirection) => {
    setSortBy(key)
    setSortDir(dir)
    setPage(1)
  }

  const openNueva = () => {
    setEditingIniciativa(undefined)
    setFichaOpen(true)
  }

  const openEditar = (iniciativa: CarteraIniciativa) => {
    setEditingIniciativa(iniciativa)
    setFichaOpen(true)
  }

  const nextCodigo = () => {
    const nums = iniciativas.map((item) => Number(item.codigo.split('-').pop()) || 0)
    const next = Math.max(0, ...nums) + 1
    return `C-01-${String(next).padStart(3, '0')}`
  }

  const handleSaveIniciativa = (data: IniciativaFormData) => {
    if (editingIniciativa) {
      setIniciativas((prev) =>
        prev.map((item) =>
          item.id === editingIniciativa.id
            ? {
                ...item,
                nombre: data.nombre,
                tipo: data.tipo,
                fuente: data.fuente,
                presupuesto: data.presupuesto,
                problema: data.problema,
                objetivo: data.objetivo,
                descripcion: data.descripcion,
                beneficiarios: data.beneficiarios,
              }
            : item,
        ),
      )
      toast.success('Iniciativa actualizada', editingIniciativa.codigo)
    } else {
      const nueva: CarteraIniciativa = {
        id: `c-${Date.now()}`,
        codigo: nextCodigo(),
        nombre: data.nombre,
        tipo: data.tipo,
        fuente: data.fuente,
        presupuesto: data.presupuesto,
        estado: 'registrado',
        prioridad: 'media',
        problema: data.problema,
        objetivo: data.objetivo,
        descripcion: data.descripcion,
        beneficiarios: data.beneficiarios,
        fechaRegistro: new Date().toISOString().slice(0, 10),
      }
      setIniciativas((prev) => [nueva, ...prev])
      toast.success('Iniciativa registrada', nueva.codigo)
    }
    setFichaOpen(false)
    setEditingIniciativa(undefined)
  }

  const handleConfirmAccion = (accion: CarteraAccion, iniciativa: CarteraIniciativa) => {
    const estado: CarteraEstado =
      accion === 'priorizar' ? 'priorizado' : accion === 'aprobar' ? 'aprobado' : 'descartado'
    setIniciativas((prev) => prev.map((item) => (item.id === iniciativa.id ? { ...item, estado } : item)))
    setAccionConfirm(null)
    setIniciativaAccion(null)
    if (accion === 'priorizar') {
      toast.success('Iniciativa priorizada', `${iniciativa.codigo} pasó al estado Priorizado`)
    } else if (accion === 'aprobar') {
      toast.success('Iniciativa aprobada', `${iniciativa.codigo} pasó al estado Aprobado`)
    } else {
      toast.warning('Iniciativa descartada', `${iniciativa.codigo} fue marcada como Descartada`)
    }
  }

  const actionButton =
    'rounded-lg p-1.5 text-foreground/50 transition hover:bg-primary/10 hover:text-primary disabled:cursor-not-allowed disabled:opacity-30'

  const columns: Column<CarteraIniciativa>[] = [
    {
      key: 'codigo',
      header: 'Código',
      sortable: true,
      render: (iniciativa) => <span className="font-medium text-primary">{iniciativa.codigo}</span>,
    },
    {
      key: 'nombre',
      header: 'Nombre',
      sortable: true,
      render: (iniciativa) => (
        <button
          type="button"
          onClick={(event) => {
            event.stopPropagation()
            setDetalle(iniciativa)
          }}
          className="text-left font-medium text-foreground transition hover:text-primary hover:underline"
        >
          {iniciativa.nombre}
        </button>
      ),
    },
    {
      key: 'tipo',
      header: 'Tipo',
      sortable: true,
      render: (iniciativa) => <Badge tone="neutral">{tipoLabels[iniciativa.tipo]}</Badge>,
    },
    {
      key: 'fuente',
      header: 'Fuente',
      sortable: true,
      render: (iniciativa) => <span className="text-foreground/80">{fuenteLabels[iniciativa.fuente]}</span>,
    },
    {
      key: 'presupuesto',
      header: 'Presupuesto',
      align: 'right',
      sortable: true,
      render: (iniciativa) => (
        <span className="font-medium tabular-nums text-foreground">{formatCurrency(iniciativa.presupuesto)}</span>
      ),
    },
    {
      key: 'estado',
      header: 'Estado',
      sortable: true,
      render: (iniciativa) => <Badge status={iniciativa.estado} />,
    },
    {
      key: 'prioridad',
      header: 'Prioridad',
      align: 'center',
      sortable: true,
      render: (iniciativa) => (
        <Badge tone={carteraPrioridadTones[iniciativa.prioridad]}>{carteraPrioridadLabels[iniciativa.prioridad]}</Badge>
      ),
    },
    {
      key: 'acciones',
      header: 'Acciones',
      align: 'center',
      render: (iniciativa) => (
        <div className="flex items-center justify-center gap-1" onClick={(event) => event.stopPropagation()}>
          <button
            type="button"
            onClick={() => setDetalle(iniciativa)}
            className={actionButton}
            aria-label={`Ver detalles de ${iniciativa.codigo}`}
            title="Ver detalles"
          >
            <Eye className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => openEditar(iniciativa)}
            className={actionButton}
            aria-label={`Editar ${iniciativa.codigo}`}
            title="Editar"
          >
            <Pencil className="h-4 w-4" />
          </button>
          {iniciativa.estado === 'registrado' && (
            <button
              type="button"
              onClick={() => {
                setIniciativaAccion(iniciativa)
                setAccionConfirm('priorizar')
              }}
              className={actionButton}
              aria-label={`Priorizar ${iniciativa.codigo}`}
              title="Priorizar"
            >
              <ListChecks className="h-4 w-4" />
            </button>
          )}
          {iniciativa.estado === 'priorizado' && (
            <button
              type="button"
              onClick={() => {
                setIniciativaAccion(iniciativa)
                setAccionConfirm('aprobar')
              }}
              className={actionButton}
              aria-label={`Aprobar ${iniciativa.codigo}`}
              title="Aprobar"
            >
              <CheckCircle2 className="h-4 w-4" />
            </button>
          )}
          {iniciativa.estado !== 'descartado' && (
            <button
              type="button"
              onClick={() => {
                setIniciativaAccion(iniciativa)
                setAccionConfirm('descartar')
              }}
              className={actionButton}
              aria-label={`Descartar ${iniciativa.codigo}`}
              title="Descartar"
            >
              <Trash2 className="h-4 w-4" />
            </button>
          )}
        </div>
      ),
    },
  ]

  return (
    <>
      <PageHeader
        title="Gestión de Cartera"
        description="Registre y administre las iniciativas de inversión de la cartera (P-01)"
        actions={
          <>
            <Button variant="outline" onClick={() => setPriorizacionOpen(true)}>
              <ListChecks className="h-4 w-4" />
              Priorizar
            </Button>
            <Button onClick={openNueva}>
              <Plus className="h-4 w-4" />
              Nueva iniciativa
            </Button>
          </>
        }
      />

      <Card
        title="Listado de iniciativas"
        description={`${sorted.length} ${sorted.length === 1 ? 'iniciativa' : 'iniciativas'} en la cartera`}
      >
        <div className="mb-4">
          <SearchBar
            value={search}
            onChange={(value) => {
              setSearch(value)
              setPage(1)
            }}
            placeholder="Buscar por nombre o código…"
            filters={
              <div className="grid gap-4 sm:grid-cols-3">
                <SelectField
                  name="filtro-tipo"
                  label="Tipo"
                  placeholder="Todos los tipos"
                  options={tipoOptions}
                  value={filtroTipo}
                  onChange={(event) => {
                    setFiltroTipo(event.target.value)
                    setPage(1)
                  }}
                />
                <SelectField
                  name="filtro-estado"
                  label="Estado"
                  placeholder="Todos los estados"
                  options={estadoOptions}
                  value={filtroEstado}
                  onChange={(event) => {
                    setFiltroEstado(event.target.value)
                    setPage(1)
                  }}
                />
                <SelectField
                  name="filtro-fuente"
                  label="Fuente de financiamiento"
                  placeholder="Todas las fuentes"
                  options={fuenteOptions}
                  value={filtroFuente}
                  onChange={(event) => {
                    setFiltroFuente(event.target.value)
                    setPage(1)
                  }}
                />
              </div>
            }
          />
        </div>

        {hasFilters && (
          <div className="mb-4 flex items-center justify-between rounded-lg bg-primary/5 px-4 py-2.5">
            <p className="text-sm text-foreground/70">
              {filtered.length} {filtered.length === 1 ? 'iniciativa coincide' : 'iniciativas coinciden'} con los
              filtros
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="text-sm font-medium text-primary transition hover:underline"
            >
              Limpiar filtros
            </button>
          </div>
        )}

        <Table
          columns={columns}
          data={pageData}
          rowKey={(iniciativa) => iniciativa.id}
          onRowClick={(iniciativa) => setDetalle(iniciativa)}
          sortBy={sortBy}
          sortDir={sortDir}
          onSortChange={handleSortChange}
          emptyMessage="No se encontraron iniciativas con los filtros seleccionados"
          pagination={{
            page: safePage,
            pageSize,
            total: sorted.length,
            onPageChange: setPage,
            onPageSizeChange: (size) => {
              setPageSize(size)
              setPage(1)
            },
            pageSizeOptions: [10, 25, 50],
          }}
        />
      </Card>

      <FichaIniciativaModal
        open={fichaOpen}
        onClose={() => {
          setFichaOpen(false)
          setEditingIniciativa(undefined)
        }}
        onSave={handleSaveIniciativa}
        iniciativa={editingIniciativa}
      />

      <DetalleIniciativaModal iniciativa={detalle} onClose={() => setDetalle(null)} />

      <ConfirmarAccionModal
        accion={accionConfirm}
        iniciativa={iniciativaAccion}
        onClose={() => {
          setAccionConfirm(null)
          setIniciativaAccion(null)
        }}
        onConfirm={handleConfirmAccion}
      />

      <PriorizacionModal
        open={priorizacionOpen}
        projects={mockProjects}
        onClose={() => setPriorizacionOpen(false)}
      />
    </>
  )
}
