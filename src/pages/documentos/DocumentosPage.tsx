import { FolderOpen } from 'lucide-react'
import { ModulePlaceholder } from '@/components/common/ModulePlaceholder'

export function DocumentosPage() {
  return (
    <ModulePlaceholder
      title="Gestión de Documentos"
      codigo="P-06"
      description="Administre los documentos de los proyectos: contratos, expedientes técnicos, informes y otros documentos oficiales."
      icon={<FolderOpen className="h-8 w-8" />}
    />
  )
}
