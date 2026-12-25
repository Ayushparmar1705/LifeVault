import { getIdentityApiBaseUrl } from '../../lib/apiConfig'
import type {
  ApiErrorResponse,
  RegisterField,
  RegisterFieldErrors,
  RegisterRequest,
  RegisterResponse,
} from './authTypes'

const REGISTER_ENDPOINT = `${getIdentityApiBaseUrl()}/api/v1/auth/register`

const KNOWN_FIELDS = new Set<RegisterField>(['fullName', 'email', 'password'])

export class ApiRequestError extends Error {
  readonly status: number
  readonly fieldErrors: RegisterFieldErrors

  constructor(status: number, message: string, fieldErrors: RegisterFieldErrors = {}) {
    super(message)
    this.name = 'ApiRequestError'
    this.status = status
    this.fieldErrors = fieldErrors
  }
}

function toFieldErrors(raw?: Record<string, string> | null): RegisterFieldErrors {
  if (!raw) {
    return {}
  }

  const mapped: RegisterFieldErrors = {}
  for (const [key, value] of Object.entries(raw)) {
    if (KNOWN_FIELDS.has(key as RegisterField)) {
      mapped[key as RegisterField] = value
    }
  }
  return mapped
}

export async function registerUser(
  payload: RegisterRequest,
  signal?: AbortSignal,
): Promise<RegisterResponse> {
  let response: Response

  try {
    response = await fetch(REGISTER_ENDPOINT, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({
        fullName: payload.fullName.trim(),
        email: payload.email.trim(),
        password: payload.password,
      }),
      signal,
    })
  } catch (error) {
    if (error instanceof DOMException && error.name === 'AbortError') {
      throw error
    }
    throw new ApiRequestError(
      0,
      'Unable to reach the identity service. Check that the backend is running and try again.',
    )
  }

  if (response.status === 201) {
    return (await response.json()) as RegisterResponse
  }

  let errorBody: ApiErrorResponse | null
  try {
    errorBody = (await response.json()) as ApiErrorResponse
  } catch {
    errorBody = null
  }

  if (response.status === 409) {
    throw new ApiRequestError(
      409,
      errorBody?.message ?? 'An account with this email already exists.',
      { email: 'An account with this email already exists' },
    )
  }

  if (response.status === 400) {
    throw new ApiRequestError(
      400,
      errorBody?.message ?? 'Please check the highlighted fields and try again.',
      toFieldErrors(errorBody?.fieldErrors),
    )
  }

  throw new ApiRequestError(
    response.status,
    errorBody?.message ?? 'Registration failed due to an unexpected server error. Please try again.',
  )
}
