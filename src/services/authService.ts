import { api, getToken } from '@/api/axios'
import { mockAuth } from './mockAuth'
import type { ApiError, AuthResponse, LoginPayload, RegisterPayload, User } from '@/types'

// Cuando la API real no está disponible (sin backend o ruta /api sin proxy),
// la autenticación cae al mock local para permitir el desarrollo del frontend.
const MOCK_FALLBACK_STATUSES = new Set([0, 404, 405])

function shouldUseMock(error: unknown): boolean {
  if (!error || typeof error !== 'object') return false
  const status = (error as ApiError).status
  return MOCK_FALLBACK_STATUSES.has(status)
}

export const authService = {
  async login(payload: LoginPayload): Promise<AuthResponse> {
    try {
      const { data } = await api.post<AuthResponse>('/auth/login', payload)
      return data
    } catch (error) {
      if (shouldUseMock(error)) return mockAuth.login(payload)
      throw error
    }
  },

  async register(payload: RegisterPayload): Promise<AuthResponse> {
    try {
      const { data } = await api.post<AuthResponse>('/auth/register', payload)
      return data
    } catch (error) {
      if (shouldUseMock(error)) return mockAuth.register(payload)
      throw error
    }
  },

  async getCurrentUser(): Promise<User> {
    try {
      const { data } = await api.get<User>('/auth/me')
      return data
    } catch (error) {
      if (shouldUseMock(error)) return mockAuth.getCurrentUser(getToken())
      throw error
    }
  },

  async logout(): Promise<void> {
    try {
      await api.post('/auth/logout')
    } catch {
      // Sin backend: la sesión se limpia localmente desde AuthContext.
    }
  },
}
