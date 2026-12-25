export type UserStatus =
  | 'PENDING_VERIFICATION'
  | 'ACTIVE'
  | 'DEACTIVATED'
  | 'SUSPENDED'

export interface RegisterRequest {
  email: string
  password: string
  fullName: string
}

export interface RegisterResponse {
  id: string
  email: string
  fullName: string
  status: UserStatus
  emailVerified: boolean
  createdAt: string
}

export interface ApiErrorResponse {
  timestamp?: string
  status?: number
  error?: string
  message?: string
  path?: string
  fieldErrors?: Record<string, string> | null
}

export type RegisterField = keyof RegisterRequest

export type RegisterFieldErrors = Partial<Record<RegisterField, string>>
