import { environment } from "../environment"

export interface LoginCredentials {
  username: string
}

export interface LoginResponse {
  token?: string
  user?: {
    id: string
    username: string
    name?: string
  }
  message?: string
}

export interface AuthError {
  message: string
  status?: number
}

class AuthService {
  async login(credentials: LoginCredentials): Promise<LoginResponse> {
    try {
      const response = await fetch(`${environment.apiUrl}/auth/login`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(credentials),
      })

      const data = await response.json()

      if (!response.ok) {
        throw {
          message: data.message || 'Error al iniciar sesión',
          status: response.status,
        } as AuthError
      }

      // Guardar token si existe
      if (data.token) {
        localStorage.setItem('auth_token', data.token)
        if (data.user) {
          localStorage.setItem('user', JSON.stringify(data.user))
        }
      }

      return data
    } catch (error) {
      if (error && typeof error === 'object' && 'message' in error) {
        throw error as AuthError
      }
      throw {
        message: 'Error de conexión. Por favor, verifica que el servidor esté ejecutándose.',
        status: 0,
      } as AuthError
    }
  }

  logout(): void {
    localStorage.removeItem('auth_token')
    localStorage.removeItem('user')
  }

  isAuthenticated(): boolean {
    return !!localStorage.getItem('auth_token')
  }

  getToken(): string | null {
    return localStorage.getItem('auth_token')
  }

  getUser(): any | null {
    const user = localStorage.getItem('user')
    return user ? JSON.parse(user) : null
  }
}

export const authService = new AuthService()

