---
name: frontend-auth
description: Registration, login, verification, password reset, sessions and profile. Use for LifeVault frontend tasks in this scope.
---
# frontend-auth

Apply frontend-core first.

FR-AUTH-01–04. Start with registration form only: name/email/password fields as confirmed by backend DTO, accessible validation, pending submit, duplicate email/error handling and success message. Verify POST /api/v1/auth/register contract. Never display or log password. Do not assume login exists. Later add login, verification, reset, logout and session management. Test valid/invalid input, duplicate submit and server failures.
