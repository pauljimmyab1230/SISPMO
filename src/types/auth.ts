export type UserRole = 'admin' | 'manager' | 'viewer'

export interface User {
  id: string
  nombre: string
  apellido: string
  email: string
  rol: UserRole
  avatarUrl?: string
}

export interface LoginPayload {
  email: string
  password: string
}

export interface RegisterPayload {
  nombre: string
  apellido: string
  email: string
  password: string
  rol?: UserRole
}

export interface AuthResponse {
  token: string
  user: User
}
