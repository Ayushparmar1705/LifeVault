import type { RegisterFieldErrors, RegisterRequest } from './authTypes'

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export function validateRegisterForm(values: RegisterRequest): RegisterFieldErrors {
  const errors: RegisterFieldErrors = {}

  const trimmedName = values.fullName.trim()
  if (!trimmedName) {
    errors.fullName = 'Full name is required'
  } else if (trimmedName.length > 150) {
    errors.fullName = 'Full name must not exceed 150 characters'
  }

  const trimmedEmail = values.email.trim()
  if (!trimmedEmail) {
    errors.email = 'Email is required'
  } else if (!EMAIL_PATTERN.test(trimmedEmail)) {
    errors.email = 'Email must be valid'
  } else if (trimmedEmail.length > 255) {
    errors.email = 'Email must not exceed 255 characters'
  }

  if (!values.password) {
    errors.password = 'Password is required'
  } else if (values.password.length < 8 || values.password.length > 72) {
    errors.password = 'Password must be between 8 and 72 characters'
  }

  return errors
}
