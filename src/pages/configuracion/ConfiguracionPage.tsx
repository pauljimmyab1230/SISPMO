import { PageHeader } from '@/components/common/PageHeader'
import { Card } from '@/components/common/Card'
import { Button } from '@/components/common/Button'

export function ConfiguracionPage() {
  return (
    <>
      <PageHeader
        title="Configuración del Sistema"
        description="Administre las opciones generales de la plataforma"
      />

      <div className="grid gap-4 lg:grid-cols-2">
        <Card title="Perfil institucional" description="Datos generales de la institución">
          <div className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <p className="text-sm font-medium text-foreground">Institución</p>
                <p className="mt-0.5 text-sm text-foreground/60">Gobierno Local</p>
              </div>
              <div>
                <p className="text-sm font-medium text-foreground">RUC</p>
                <p className="mt-0.5 text-sm text-foreground/60">20123456789</p>
              </div>
            </div>
            <Button variant="outline" size="sm">Editar perfil</Button>
          </div>
        </Card>

        <Card title="Preferencias" description="Personalización del sistema">
          <div className="space-y-3">
            <label className="flex items-center justify-between gap-4">
              <span className="text-sm text-foreground">Notificaciones por correo</span>
              <input type="checkbox" className="h-4 w-4 accent-primary" defaultChecked />
            </label>
            <label className="flex items-center justify-between gap-4">
              <span className="text-sm text-foreground">Alertas de vencimiento</span>
              <input type="checkbox" className="h-4 w-4 accent-primary" defaultChecked />
            </label>
          </div>
        </Card>

        <Card title="Usuarios y roles" description="Administración de accesos" className="lg:col-span-2">
          <p className="text-sm text-foreground/60">
            La administración de usuarios, roles y permisos estará disponible próximamente.
          </p>
        </Card>
      </div>
    </>
  )
}
