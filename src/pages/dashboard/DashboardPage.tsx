import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Line,
  LineChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import {
  Activity,
  FolderCheck,
  FolderKanban,
  Layers,
  TrendingDown,
  TrendingUp,
} from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { PageHeader } from '@/components/common/PageHeader'
import { Card } from '@/components/common/Card'
import { Badge } from '@/components/common/Badge'
import { Button } from '@/components/common/Button'
import { SelectField } from '@/components/common/SelectField'
import { Table } from '@/components/common/Table'
import type { Column } from '@/components/common/Table'
import { cn } from '@/utils/cn'
import { formatDate } from '@/utils/format'
import type { Project, ProjectStatus, ProjectType } from '@/types'
import { mockProjects, projectStatusLabels, projectTypeLabels } from '@/pages/proyectos/proyectosData'
import { activityMeta, monthlyEvolution, recentActivities } from './dashboardData'

interface Kpi {
  key: string
  title: string
  value: number
  icon: LucideIcon
  iconClass: string
  trend: string
  trendUp: boolean
}

const PIE_COLORS = ['#2d6a4f', '#1b4332', '#40916c', '#d97706']

const statusOptions = (Object.keys(projectStatusLabels) as ProjectStatus[]).map((status) => ({
  value: status,
  label: projectStatusLabels[status],
}))

const typeOptions = (Object.keys(projectTypeLabels) as ProjectType[]).map((type) => ({
  value: type,
  label: projectTypeLabels[type],
}))

export function DashboardPage() {
  const [estado, setEstado] = useState('')
  const [tipo, setTipo] = useState('')
  const [responsable, setResponsable] = useState('')

  const responsables = useMemo(
    () => [...new Set(mockProjects.map((project) => project.responsable))].sort(),
    [],
  )

  const kpis: Kpi[] = useMemo(() => {
    const enEjecucion = mockProjects.filter((p) => p.estado === 'en_progreso').length
    const enFormulacion = mockProjects.filter((p) => p.estado === 'en_formulacion').length
    const cerrados = mockProjects.filter((p) => p.estado === 'cerrado' || p.estado === 'completado').length

    return [
      {
        key: 'total',
        title: 'Total de proyectos',
        value: mockProjects.length,
        icon: FolderKanban,
        iconClass: 'bg-primary/10 text-primary',
        trend: '+12%',
        trendUp: true,
      },
      {
        key: 'ejecucion',
        title: 'Proyectos en ejecución',
        value: enEjecucion,
        icon: Activity,
        iconClass: 'bg-sky-100 text-sky-600',
        trend: '+8%',
        trendUp: true,
      },
      {
        key: 'formulacion',
        title: 'Proyectos en formulación',
        value: enFormulacion,
        icon: Layers,
        iconClass: 'bg-amber-100 text-amber-600',
        trend: '-3%',
        trendUp: false,
      },
      {
        key: 'cerrados',
        title: 'Proyectos cerrados',
        value: cerrados,
        icon: FolderCheck,
        iconClass: 'bg-emerald-100 text-emerald-600',
        trend: '+5%',
        trendUp: true,
      },
    ]
  }, [])

  const barData = useMemo(() => {
    const order: ProjectStatus[] = ['en_formulacion', 'en_progreso', 'pausado', 'completado', 'cerrado', 'cancelado']
    return order
      .map((status) => ({
        estado: projectStatusLabels[status],
        Proyectos: mockProjects.filter((p) => p.estado === status).length,
      }))
      .filter((entry) => entry.Proyectos > 0)
  }, [])

  const pieData = useMemo(() => {
    const order: ProjectType[] = ['fondo_concursable', 'cooperacion', 'interno', 'licitacion']
    return order.map((type) => ({
      name: projectTypeLabels[type],
      value: mockProjects.filter((p) => p.tipo === type).length,
    }))
  }, [])

  const filteredProjects = useMemo(() => {
    return mockProjects.filter(
      (project) =>
        (!estado || project.estado === estado) &&
        (!tipo || project.tipo === tipo) &&
        (!responsable || project.responsable === responsable),
    )
  }, [estado, tipo, responsable])

  const recentProjects = filteredProjects.slice(0, 5)
  const hasFilters = Boolean(estado || tipo || responsable)

  const resetFilters = () => {
    setEstado('')
    setTipo('')
    setResponsable('')
  }

  const columns: Column<Project>[] = [
    {
      key: 'codigo',
      header: 'Código',
      render: (project) => <span className="font-medium text-primary">{project.codigo}</span>,
    },
    {
      key: 'nombre',
      header: 'Nombre',
      render: (project) => (
        <Link
          to={`/proyectos/${project.id}`}
          className="font-medium text-foreground transition hover:text-primary hover:underline"
        >
          {project.nombre}
        </Link>
      ),
    },
    {
      key: 'tipo',
      header: 'Tipo',
      render: (project) => <Badge tone="neutral">{projectTypeLabels[project.tipo]}</Badge>,
    },
    {
      key: 'estado',
      header: 'Estado',
      render: (project) => <Badge status={project.estado} />,
    },
    {
      key: 'responsable',
      header: 'Responsable',
    },
    {
      key: 'fechaInicio',
      header: 'Fecha de inicio',
      render: (project) => formatDate(project.fechaInicio),
    },
  ]

  return (
    <>
      <PageHeader
        title="Dashboard"
        description="Resumen general del sistema de proyectos y obras"
        actions={<Button>Exportar reporte</Button>}
      />

      {/* KPIs */}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {kpis.map((kpi) => (
          <Card key={kpi.key} className="p-5">
            <div className="flex items-start justify-between">
              <div className={cn('flex h-11 w-11 items-center justify-center rounded-xl', kpi.iconClass)}>
                <kpi.icon className="h-5 w-5" />
              </div>
              <span
                title="vs mes anterior"
                className={cn(
                  'inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-medium',
                  kpi.trendUp ? 'bg-emerald-100 text-emerald-700' : 'bg-red-100 text-red-700',
                )}
              >
                {kpi.trendUp ? <TrendingUp className="h-3.5 w-3.5" /> : <TrendingDown className="h-3.5 w-3.5" />}
                {kpi.trend}
              </span>
            </div>
            <p className="mt-4 text-3xl font-semibold text-foreground">{kpi.value}</p>
            <p className="mt-1 text-sm text-foreground/60">{kpi.title}</p>
          </Card>
        ))}
      </div>

      {/* Gráficos */}
      <div className="mt-6 grid gap-4 lg:grid-cols-3">
        <Card title="Proyectos por estado" description="Distribución según estado actual" className="lg:col-span-2">
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={barData} margin={{ top: 8, right: 8, left: -16, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" vertical={false} />
                <XAxis dataKey="estado" tick={{ fontSize: 12 }} />
                <YAxis allowDecimals={false} tick={{ fontSize: 12 }} />
                <Tooltip cursor={{ fill: 'rgba(45, 106, 79, 0.06)' }} />
                <Bar dataKey="Proyectos" fill="#2d6a4f" radius={[6, 6, 0, 0]} maxBarSize={48} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card title="Distribución por tipo" description="Tipo de financiamiento">
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={pieData}
                  dataKey="value"
                  nameKey="name"
                  innerRadius={55}
                  outerRadius={85}
                  paddingAngle={2}
                >
                  {pieData.map((entry, index) => (
                    <Cell key={entry.name} fill={PIE_COLORS[index % PIE_COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend wrapperStyle={{ fontSize: 12 }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card title="Evolución de proyectos" description="Proyectos registrados por mes" className="lg:col-span-2">
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={monthlyEvolution} margin={{ top: 8, right: 8, left: -16, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" vertical={false} />
                <XAxis dataKey="mes" tick={{ fontSize: 12 }} />
                <YAxis allowDecimals={false} tick={{ fontSize: 12 }} />
                <Tooltip />
                <Line
                  type="monotone"
                  dataKey="cantidad"
                  name="Proyectos"
                  stroke="#1b4332"
                  strokeWidth={2}
                  dot={{ r: 3 }}
                  activeDot={{ r: 5 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card title="Actividades recientes" description="Últimos movimientos del sistema">
          <ol className="space-y-4">
            {recentActivities.map((activity) => {
              const meta = activityMeta[activity.type]
              return (
                <li key={activity.id} className="flex items-start gap-3">
                  <span className={cn('mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg', meta.iconClass)}>
                    <meta.icon className="h-4 w-4" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-medium text-foreground">{activity.title}</p>
                    <p className="truncate text-xs text-foreground/50">{activity.description}</p>
                    <p className="mt-0.5 text-xs text-foreground/40">{activity.time}</p>
                  </div>
                </li>
              )
            })}
          </ol>
        </Card>
      </div>

      {/* Proyectos recientes */}
      <Card
        title="Proyectos recientes"
        description="Últimos proyectos registrados"
        className="mt-6"
        actions={
          <Link to="/proyectos" className="text-sm font-medium text-primary transition hover:underline">
            Ver todos
          </Link>
        }
      >
        <div className="mb-5 grid gap-4 sm:grid-cols-3">
          <SelectField
            name="filtro-estado"
            label="Estado"
            placeholder="Todos los estados"
            options={statusOptions}
            value={estado}
            onChange={(event) => setEstado(event.target.value)}
          />
          <SelectField
            name="filtro-tipo"
            label="Tipo"
            placeholder="Todos los tipos"
            options={typeOptions}
            value={tipo}
            onChange={(event) => setTipo(event.target.value)}
          />
          <SelectField
            name="filtro-responsable"
            label="Responsable"
            placeholder="Todos los responsables"
            options={responsables.map((r) => ({ value: r, label: r }))}
            value={responsable}
            onChange={(event) => setResponsable(event.target.value)}
          />
        </div>

        {hasFilters && (
          <div className="mb-4 flex items-center justify-between rounded-lg bg-primary/5 px-4 py-2.5">
            <p className="text-sm text-foreground/70">
              {filteredProjects.length} {filteredProjects.length === 1 ? 'proyecto coincide' : 'proyectos coinciden'} con los filtros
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
          data={recentProjects}
          rowKey={(project) => project.id}
          emptyMessage="No se encontraron proyectos con los filtros seleccionados"
        />
      </Card>
    </>
  )
}
