/**
 * Public API base URLs for the LifeVault identity service.
 * Browser environment variables are public; never place secrets here.
 */
export const IDENTITY_API_ENDPOINTS = {
  // Local backend (use empty string in dev to go through Vite's /api proxy to http://localhost:8081)
  local: 'http://localhost:8081',

  // Testing / Preproduction deployment (Render)
  testing: 'https://lifevault-identity-service.onrender.com',

  // Live / Production deployment (not configured yet — uncomment and set URL when ready)
  // live: 'https://api.your-production-domain.com',
} as const

export type ApiEnvironment = keyof typeof IDENTITY_API_ENDPOINTS

const ENV_BASE_URL = (import.meta.env.VITE_API_BASE_URL ?? '').trim()

/**
 * Resolves the active base URL for identity-service requests.
 * Uses VITE_API_BASE_URL when provided; otherwise defaults to empty string
 * so local development uses Vite's /api proxy without CORS issues.
 */
export function getIdentityApiBaseUrl(): string {
  return ENV_BASE_URL.replace(/\/+$/, '')
}
