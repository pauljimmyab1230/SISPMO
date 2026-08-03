import { lazy, Suspense } from 'react'
import { Navigate, Route, Routes } from 'react-router-dom'
import { Layout } from '@/components/layout/Layout'
import { ProtectedRoute } from './ProtectedRoute'
import { LoginPage } from '@/pages/auth/LoginPage'
import { RegisterPage } from '@/pages/auth/RegisterPage'
import { CarteraPage } from '@/pages/cartera/CarteraPage'
import { ProyectosPage } from '@/pages/proyectos/ProyectosPage'
import { ProyectoDetallePage } from '@/pages/proyectos/ProyectoDetallePage'
import { LicitacionesPage } from '@/pages/licitaciones/LicitacionesPage'
import { AdquisicionesPage } from '@/pages/adquisiciones/AdquisicionesPage'
import { DocumentosPage } from '@/pages/documentos/DocumentosPage'
import { ConfiguracionPage } from '@/pages/configuracion/ConfiguracionPage'
import { NotFoundPage } from '@/pages/NotFoundPage'

const DashboardPage = lazy(() =>
  import('@/pages/dashboard/DashboardPage').then((module) => ({ default: module.DashboardPage })),
)

export function AppRouter() {
  return (
    <Suspense fallback={<PageLoader />}>
      <Routes>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />

        <Route element={<ProtectedRoute />}>
          <Route element={<Layout />}>
            <Route index element={<Navigate to="/dashboard" replace />} />
            <Route path="/dashboard" element={<DashboardPage />} />
            <Route path="/cartera" element={<CarteraPage />} />
            <Route path="/proyectos" element={<ProyectosPage />} />
            <Route path="/proyectos/:id" element={<ProyectoDetallePage />} />
            <Route path="/licitaciones" element={<LicitacionesPage />} />
            <Route path="/adquisiciones" element={<AdquisicionesPage />} />
            <Route path="/documentos" element={<DocumentosPage />} />
            <Route path="/configuracion" element={<ConfiguracionPage />} />
          </Route>
        </Route>

        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </Suspense>
  )
}

function PageLoader() {
  return (
    <div className="flex min-h-screen items-center justify-center">
      <svg
        className="h-8 w-8 animate-spin text-primary"
        viewBox="0 0 24 24"
        fill="none"
        aria-hidden="true"
      >
        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
        <path
          className="opacity-75"
          fill="currentColor"
          d="M4 12a8 8 0 0 1 8-8V0C5.373 0 0 5.373 0 12h4z"
        />
      </svg>
    </div>
  )
}
