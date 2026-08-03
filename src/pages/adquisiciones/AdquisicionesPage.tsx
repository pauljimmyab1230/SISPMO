import { ModulePlaceholder } from '@/components/common/ModulePlaceholder'
import { Button } from '@/components/common/Button'

export function AdquisicionesPage() {
  return (
    <ModulePlaceholder
      title="Gestión de Adquisiciones"
      codigo="P-05"
      description="Administre las adquisiciones y contrataciones del sistema. Registre requerimientos, órdenes de compra y su estado de ejecución."
      actions={<Button>Nueva adquisición</Button>}
    />
  )
}
