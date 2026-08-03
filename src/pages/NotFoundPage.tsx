import { Link } from 'react-router-dom'
import { Button } from '@/components/common/Button'

export function NotFoundPage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-background p-4 text-center">
      <p className="text-6xl font-bold text-primary">404</p>
      <h1 className="mt-4 text-2xl font-semibold text-foreground">Página no encontrada</h1>
      <p className="mt-2 max-w-md text-sm text-foreground/60">
        La página que estás buscando no existe o ha sido movida.
      </p>
      <Link to="/dashboard" className="mt-6">
        <Button>Volver al dashboard</Button>
      </Link>
    </div>
  )
}
