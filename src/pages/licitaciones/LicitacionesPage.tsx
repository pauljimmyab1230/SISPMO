import { ModulePlaceholder } from '@/components/common/ModulePlaceholder'
import { Button } from '@/components/common/Button'

export function LicitacionesPage() {
  return (
    <ModulePlaceholder
      title="Gestión de Licitaciones"
      codigo="P-03"
      description="Gestione los procesos de selección y licitaciones del sistema. Publique convocatorias, registre postores y dé seguimiento al estado de cada proceso."
      actions={<Button>Nueva licitación</Button>}
    />
  )
}
