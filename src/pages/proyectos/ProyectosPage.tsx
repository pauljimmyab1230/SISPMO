import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { PageHeader } from '@/components/common/PageHeader'
import { Button } from '@/components/common/Button'
import { Modal } from '@/components/common/Modal'
import { Input } from '@/components/common/Input'
import { ProjectFilters } from '@/components/projects/ProjectFilters'
import { ProjectCard } from '@/components/projects/ProjectCard'
import type { ProjectFilters as ProjectFiltersType } from '@/types'
import { mockProjects } from './proyectosData'

export function ProyectosPage() {
  const navigate = useNavigate()
  const [filters, setFilters] = useState<ProjectFiltersType>({})
  const [createOpen, setCreateOpen] = useState(false)

  const filteredProjects = useMemo(() => {
    return mockProjects.filter((project) => {
      if (filters.estado && project.estado !== filters.estado) return false
      if (filters.prioridad && project.prioridad !== filters.prioridad) return false
      if (filters.busqueda) {
        const query = filters.busqueda.toLowerCase()
        if (!project.nombre.toLowerCase().includes(query) && !project.codigo.toLowerCase().includes(query)) {
          return false
        }
      }
      return true
    })
  }, [filters])

  return (
    <>
      <PageHeader
        title="Gestión de Proyectos"
        description="Registre y dé seguimiento a los proyectos de inversión"
        actions={<Button onClick={() => setCreateOpen(true)}>Nuevo proyecto</Button>}
      />

      <div className="mb-6">
        <ProjectFilters
          filters={filters}
          onChange={setFilters}
          onReset={() => setFilters({})}
        />
      </div>

      {filteredProjects.length > 0 ? (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {filteredProjects.map((project) => (
            <ProjectCard key={project.id} project={project} onClick={(p) => navigate(`/proyectos/${p.id}`)} />
          ))}
        </div>
      ) : (
        <div className="flex h-48 items-center justify-center rounded-xl border-2 border-dashed border-foreground/15 text-sm text-foreground/50">
          No se encontraron proyectos con los filtros seleccionados
        </div>
      )}

      <Modal
        open={createOpen}
        onClose={() => setCreateOpen(false)}
        title="Nuevo proyecto"
        description="Complete la información básica del proyecto"
      >
        <form className="space-y-4">
          <Input name="codigo" label="Código" placeholder="P-02-004" />
          <Input name="nombre" label="Nombre del proyecto" placeholder="Nombre del proyecto" />
          <Input name="presupuesto" label="Presupuesto (S/)" type="number" placeholder="0.00" />
        </form>
      </Modal>
    </>
  )
}
