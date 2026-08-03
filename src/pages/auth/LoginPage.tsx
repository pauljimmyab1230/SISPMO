import { useState } from 'react'
import type { FormEvent } from 'react'
import { Landmark, Lock, Mail } from 'lucide-react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '@/hooks/useAuth'
import { useToast } from '@/hooks/useToast'
import { Button } from '@/components/common/Button'
import { InputField } from '@/components/common/InputField'
import type { ApiError } from '@/types'

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function getLoginErrorMessage(error: unknown): string {
  const status = (error as ApiError | undefined)?.status
  if (status === 0) {
    return 'Error de conexión. Verifica tu conexión a internet e inténtalo nuevamente.'
  }
  if (status === 401) {
    return 'Correo electrónico o contraseña incorrectos.'
  }
  if (status === 403) {
    return 'Tu cuenta aún no está verificada. Revisa tu correo electrónico para activarla.'
  }
  if (error instanceof Error) {
    return error.message
  }
  return 'No se pudo iniciar sesión. Inténtalo nuevamente.'
}

export function LoginPage() {
  const { login } = useAuth()
  const toast = useToast()
  const navigate = useNavigate()
  const location = useLocation()

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [remember, setRemember] = useState(true)
  const [touched, setTouched] = useState({ email: false, password: false })
  const [loading, setLoading] = useState(false)
  const [formError, setFormError] = useState('')

  const emailError = !email
    ? 'Ingresa tu correo electrónico'
    : !EMAIL_REGEX.test(email)
      ? 'Ingresa un correo electrónico válido'
      : undefined
  const passwordError = !password
    ? 'Ingresa tu contraseña'
    : password.length < 8
      ? 'La contraseña debe tener al menos 8 caracteres'
      : undefined

  const isFormInvalid = Boolean(emailError || passwordError)

  const markTouched = (field: 'email' | 'password') => {
    setTouched((prev) => ({ ...prev, [field]: true }))
  }

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault()
    setTouched({ email: true, password: true })
    setFormError('')
    if (isFormInvalid) return

    setLoading(true)
    try {
      await login({ email, password }, remember)
      toast.success('Bienvenido', 'Sesión iniciada correctamente')
      const from = (location.state as { from?: { pathname: string } } | null)?.from?.pathname
      navigate(from ?? '/dashboard', { replace: true })
    } catch (error) {
      setFormError(getLoginErrorMessage(error))
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-gradient-to-br from-secondary via-primary to-accent p-4">
      <div className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full bg-white/10 blur-3xl" aria-hidden="true" />
      <div className="pointer-events-none absolute -bottom-24 -right-24 h-80 w-80 rounded-full bg-white/10 blur-3xl" aria-hidden="true" />

      <div className="relative w-full max-w-md">
        <div className="rounded-2xl bg-white p-8 shadow-2xl sm:p-10">
          <div className="mb-8 text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-secondary to-primary text-white shadow-lg">
              <Landmark className="h-7 w-7" />
            </div>
            <h1 className="mt-4 text-2xl font-semibold text-foreground">SISPMO</h1>
            <p className="mt-1 text-sm text-foreground/60">Sistema de Proyectos y Obras</p>
          </div>

          {formError && (
            <div
              role="alert"
              className="mb-5 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
            >
              {formError}
            </div>
          )}

          <form onSubmit={handleSubmit} noValidate className="space-y-4">
            <InputField
              name="email"
              type="email"
              label="Correo electrónico"
              placeholder="usuario@institucion.gob.pe"
              autoComplete="email"
              icon={<Mail className="h-4 w-4" />}
              value={email}
              error={touched.email ? emailError : undefined}
              onChange={(event) => setEmail(event.target.value)}
              onBlur={() => markTouched('email')}
            />

            <InputField
              name="password"
              type="password"
              label="Contraseña"
              placeholder="••••••••"
              autoComplete="current-password"
              icon={<Lock className="h-4 w-4" />}
              value={password}
              error={touched.password ? passwordError : undefined}
              onChange={(event) => setPassword(event.target.value)}
              onBlur={() => markTouched('password')}
            />

            <div className="flex items-center justify-between gap-3 pt-1">
              <label className="flex cursor-pointer items-center gap-2 text-sm text-foreground/80">
                <input
                  type="checkbox"
                  checked={remember}
                  onChange={(event) => setRemember(event.target.checked)}
                  className="h-4 w-4 rounded border-foreground/20 accent-primary"
                />
                Recordar sesión
              </label>
              <button
                type="button"
                onClick={() =>
                  toast.info('Contacta al administrador del sistema para restablecer tu contraseña.')
                }
                className="text-sm font-medium text-primary transition hover:underline"
              >
                ¿Olvidaste tu contraseña?
              </button>
            </div>

            <Button type="submit" className="mt-2 w-full" size="lg" loading={loading} disabled={isFormInvalid}>
              Iniciar sesión
            </Button>
          </form>

          <p className="mt-6 text-center text-sm text-foreground/60">
            ¿No tienes cuenta?{' '}
            <Link to="/register" className="font-medium text-primary hover:underline">
              Regístrate
            </Link>
          </p>
        </div>

        <div className="mt-4 rounded-xl bg-white/10 px-4 py-3 text-center text-xs text-white backdrop-blur-sm">
          <p className="font-medium text-white">Credenciales de demostración</p>
          <p className="mt-1 opacity-90">
            <code className="font-semibold">admin@sispmo.gob.pe</code> /{' '}
            <code className="font-semibold">admin123</code>
            <span className="mx-1.5">·</span>
            <code className="font-semibold">pendiente@sispmo.gob.pe</code> /{' '}
            <code className="font-semibold">pendiente123</code> (no verificado)
          </p>
        </div>
      </div>
    </div>
  )
}
