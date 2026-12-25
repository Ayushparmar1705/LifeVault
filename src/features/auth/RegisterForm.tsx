import { useId, useState } from 'react'
import type { ChangeEvent, FormEvent } from 'react'
import { ApiRequestError, registerUser } from './authApi'
import type {
  RegisterField,
  RegisterFieldErrors,
  RegisterRequest,
  RegisterResponse,
} from './authTypes'
import { validateRegisterForm } from './validation'

const INITIAL_VALUES: RegisterRequest = {
  fullName: '',
  email: '',
  password: '',
}

export function RegisterForm() {
  const fullNameId = useId()
  const emailId = useId()
  const passwordId = useId()
  const formErrorId = useId()
  const passwordHintId = useId()

  const [values, setValues] = useState<RegisterRequest>(INITIAL_VALUES)
  const [fieldErrors, setFieldErrors] = useState<RegisterFieldErrors>({})
  const [formError, setFormError] = useState<string | null>(null)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [showPassword, setShowPassword] = useState(false)
  const [createdAccount, setCreatedAccount] = useState<RegisterResponse | null>(null)

  const passwordLength = values.password.length
  const hasMinLength = passwordLength >= 8
  const withinMaxLength = passwordLength <= 72

  function handleFieldChange(field: RegisterField) {
    return (event: ChangeEvent<HTMLInputElement>) => {
      const nextValue = event.target.value
      setValues((prev) => ({ ...prev, [field]: nextValue }))

      if (fieldErrors[field]) {
        setFieldErrors((prev) => {
          const updated = { ...prev }
          delete updated[field]
          return updated
        })
      }
      if (formError) {
        setFormError(null)
      }
    }
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    // Guard against duplicate submits while a request is already in flight
    if (isSubmitting) {
      return
    }

    const validationErrors = validateRegisterForm(values)
    if (Object.keys(validationErrors).length > 0) {
      setFieldErrors(validationErrors)
      setFormError('Please fix the highlighted fields before submitting.')
      return
    }

    setIsSubmitting(true)
    setFieldErrors({})
    setFormError(null)

    try {
      const response = await registerUser(values)
      setCreatedAccount(response)
      // Clear sensitive password from memory after successful registration
      setValues(INITIAL_VALUES)
      setShowPassword(false)
    } catch (error) {
      if (error instanceof ApiRequestError) {
        setFieldErrors(error.fieldErrors)
        setFormError(error.message)
      } else {
        setFormError('Something went wrong while creating your account. Please try again.')
      }
    } finally {
      setIsSubmitting(false)
    }
  }

  function handleRegisterAnother() {
    setCreatedAccount(null)
    setValues(INITIAL_VALUES)
    setFieldErrors({})
    setFormError(null)
    setShowPassword(false)
  }

  if (createdAccount) {
    return (
      <section className="form-container" aria-labelledby="register-success-heading">
        <div className="status-badge">
          <svg
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <polyline points="20 6 9 17 4 12" />
          </svg>
          Account created
        </div>

        <h1 id="register-success-heading" className="form-title">
          Welcome to LifeVault
        </h1>
        <p className="form-subtitle" role="status" aria-live="polite">
          Your account has been registered and is currently awaiting email verification.
        </p>

        <dl className="account-summary">
          <div>
            <dt>Full name</dt>
            <dd>{createdAccount.fullName}</dd>
          </div>
          <div>
            <dt>Email</dt>
            <dd>{createdAccount.email}</dd>
          </div>
          <div>
            <dt>Status</dt>
            <dd>
              <span className="inline-status">
                {createdAccount.status.replaceAll('_', ' ')}
              </span>
            </dd>
          </div>
          <div>
            <dt>Account ID</dt>
            <dd className="mono-value">{createdAccount.id}</dd>
          </div>
        </dl>

        <p className="form-note">
          Sign-in and email verification will be enabled in the next release.
        </p>

        <button
          type="button"
          className="secondary-button"
          onClick={handleRegisterAnother}
        >
          Register another account
        </button>
      </section>
    )
  }

  const fullNameErrorId = `${fullNameId}-error`
  const emailErrorId = `${emailId}-error`
  const passwordErrorId = `${passwordId}-error`

  return (
    <section className="form-container" aria-labelledby="register-heading">
      <div className="form-heading-group">
        <h1 id="register-heading" className="form-title">
          Create your account
        </h1>
        <p className="form-subtitle">
          Enter your details to register your LifeVault identity.
        </p>
      </div>

      {formError && (
        <div id={formErrorId} className="alert-error" role="alert" aria-live="assertive">
          <svg
            className="alert-icon"
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <circle cx="12" cy="12" r="10" />
            <line x1="12" y1="8" x2="12" y2="12" />
            <line x1="12" y1="16" x2="12.01" y2="16" />
          </svg>
          <span>{formError}</span>
        </div>
      )}

      <form
        className="auth-form"
        onSubmit={handleSubmit}
        noValidate
        aria-busy={isSubmitting}
        aria-describedby={formError ? formErrorId : undefined}
      >
        <div className="field-group">
          <label htmlFor={fullNameId}>Full name</label>
          <input
            id={fullNameId}
            name="fullName"
            type="text"
            autoComplete="name"
            maxLength={150}
            required
            value={values.fullName}
            onChange={handleFieldChange('fullName')}
            disabled={isSubmitting}
            aria-invalid={Boolean(fieldErrors.fullName)}
            aria-describedby={fieldErrors.fullName ? fullNameErrorId : undefined}
            placeholder="Alex Morgan"
          />
          {fieldErrors.fullName && (
            <p id={fullNameErrorId} className="field-error" role="alert">
              {fieldErrors.fullName}
            </p>
          )}
        </div>

        <div className="field-group">
          <label htmlFor={emailId}>Email address</label>
          <input
            id={emailId}
            name="email"
            type="email"
            autoComplete="email"
            inputMode="email"
            maxLength={255}
            required
            value={values.email}
            onChange={handleFieldChange('email')}
            disabled={isSubmitting}
            aria-invalid={Boolean(fieldErrors.email)}
            aria-describedby={fieldErrors.email ? emailErrorId : undefined}
            placeholder="alex@example.com"
          />
          {fieldErrors.email && (
            <p id={emailErrorId} className="field-error" role="alert">
              {fieldErrors.email}
            </p>
          )}
        </div>

        <div className="field-group">
          <label htmlFor={passwordId}>Password</label>
          <div className="input-with-action">
            <input
              id={passwordId}
              name="password"
              type={showPassword ? 'text' : 'password'}
              autoComplete="new-password"
              minLength={8}
              maxLength={72}
              required
              value={values.password}
              onChange={handleFieldChange('password')}
              disabled={isSubmitting}
              aria-invalid={Boolean(fieldErrors.password)}
              aria-describedby={
                fieldErrors.password ? `${passwordHintId} ${passwordErrorId}` : passwordHintId
              }
              placeholder="Enter a strong password"
            />
            <button
              type="button"
              className="input-action-btn"
              onClick={() => setShowPassword((prev) => !prev)}
              disabled={isSubmitting}
              aria-label={showPassword ? 'Hide password' : 'Show password'}
              aria-pressed={showPassword}
            >
              {showPassword ? (
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94" />
                  <path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19" />
                  <line x1="1" y1="1" x2="23" y2="23" />
                  <path d="M14.12 14.12a3 3 0 1 1-4.24-4.24" />
                </svg>
              ) : (
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                  <circle cx="12" cy="12" r="3" />
                </svg>
              )}
            </button>
          </div>

          <ul id={passwordHintId} className="password-rules" aria-label="Password requirements">
            <li className={hasMinLength ? 'rule-met' : undefined}>
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                {hasMinLength ? (
                  <polyline points="20 6 9 17 4 12" />
                ) : (
                  <circle cx="12" cy="12" r="8" />
                )}
              </svg>
              <span>At least 8 characters</span>
            </li>
            <li className={passwordLength > 0 && withinMaxLength ? 'rule-met' : undefined}>
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                {passwordLength > 0 && withinMaxLength ? (
                  <polyline points="20 6 9 17 4 12" />
                ) : (
                  <circle cx="12" cy="12" r="8" />
                )}
              </svg>
              <span>Maximum 72 characters</span>
            </li>
          </ul>

          {fieldErrors.password && (
            <p id={passwordErrorId} className="field-error" role="alert">
              {fieldErrors.password}
            </p>
          )}
        </div>

        <button type="submit" className="primary-button" disabled={isSubmitting}>
          {isSubmitting ? (
            <>
              <span className="spinner" aria-hidden="true" />
              <span>Creating account…</span>
            </>
          ) : (
            'Create account'
          )}
        </button>

        <p className="form-note center">
          Sign-in and email verification will be available once enabled on the server.
        </p>
      </form>
    </section>
  )
}
