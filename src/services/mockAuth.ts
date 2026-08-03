import type { AuthResponse, LoginPayload, RegisterPayload, User } from '@/types'

const USERS_KEY = 'sispmo_mock_users'

interface MockUserRecord {
  user: User
  password: string
  token: string
  verified: boolean
}

const SEEDED_USERS: MockUserRecord[] = [
  {
    user: {
      id: 'u-admin',
      nombre: 'Administrador',
      apellido: 'SISPMO',
      email: 'admin@sispmo.gob.pe',
      rol: 'admin',
    },
    password: 'admin123',
    token: 'mock-token-admin',
    verified: true,
  },
  {
    user: {
      id: 'u-pendiente',
      nombre: 'Usuario',
      apellido: 'Pendiente',
      email: 'pendiente@sispmo.gob.pe',
      rol: 'viewer',
    },
    password: 'pendiente123',
    token: 'mock-token-pendiente',
    verified: false,
  },
]

function delay(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms))
}

function fail(status: number, message: string): never {
  const error = new Error(message) as Error & { status: number }
  error.status = status
  throw error
}

function readUsers(): MockUserRecord[] {
  try {
    const parsed = JSON.parse(localStorage.getItem(USERS_KEY) ?? '[]')
    return Array.isArray(parsed) ? (parsed as MockUserRecord[]) : []
  } catch {
    return []
  }
}

function writeUsers(users: MockUserRecord[]): void {
  localStorage.setItem(USERS_KEY, JSON.stringify(users))
}

function ensureUsers(): MockUserRecord[] {
  const users = readUsers()
  if (users.length === 0) {
    writeUsers(SEEDED_USERS)
    return SEEDED_USERS
  }
  return users
}

function findRecord(records: MockUserRecord[], token: string): MockUserRecord | undefined {
  return records.find((record) => record.token === token)
}

export const mockAuth = {
  async login(_payload: LoginPayload): Promise<AuthResponse> {
    await delay(400)
    // Modo diseño: se ignora la validación de credenciales y se entra como admin.
    const users = ensureUsers()
    const record = users.find((u) => u.user.email === 'admin@sispmo.gob.pe') ?? SEEDED_USERS[0]
    return { token: record.token, user: record.user }
  },

  async register(payload: RegisterPayload): Promise<AuthResponse> {
    await delay(400)
    const users = ensureUsers()
    const email = payload.email.trim().toLowerCase()
    if (users.some((u) => u.user.email.toLowerCase() === email)) {
      fail(409, 'El correo electrónico ya está registrado')
    }
    const token = `mock-token-${Date.now()}`
    const user: User = {
      id: `u-${Date.now()}`,
      nombre: payload.nombre,
      apellido: payload.apellido,
      email: payload.email,
      rol: payload.rol ?? 'viewer',
    }
    writeUsers([...users, { user, password: payload.password, token, verified: true }])
    return { token, user }
  },

  async getCurrentUser(token: string | null): Promise<User> {
    await delay(200)
    const record = token ? findRecord(readUsers(), token) : undefined
    if (!record) {
      fail(401, 'Sesión inválida')
    }
    return record.user
  },
}
