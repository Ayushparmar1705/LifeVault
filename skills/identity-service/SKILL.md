---
name: identity-service
description: Use for LifeVault identity-service implementation, debugging, tests or API design only.
---

# identity-service
Read ../lifevault-core/SKILL.md first if not already loaded.

## Scope
Registration with unique normalized email and adaptive password hash; login; short-lived JWT; rotating refresh tokens; logout/session revocation; verification/reset with expiring single-use tokens; password change; profile; account activation/deactivation; MFA later.

## Ownership
Port: 8081. Database: lifevault_identity_local (use _preprod and _prod for other environments). Baseline tables: users, refresh_tokens, user_sessions. New tables require explicit migration/design; never query another service database.

## Requirements
FR-AUTH-01–04; AC-01. Planned, not implemented.

## API contracts
POST /api/v1/auth/register, /login, /refresh, /logout, /forgot-password; PUT /api/v1/users/profile. Paths shown with proposed v1 prefix; preserve existing contracts.

## Integration
Notification for email; Audit for security events; platform account actions via authorized admin API.

## Invariants
Enforce DB unique email constraint; never return hashes or tokens in logs; prevent token replay; account status checks; verification/reset token persistence design must be approved.

## Implementation and tests
Start v0.1.0-SNAPSHOT registration only: users migration, DTO, repository, service, encoder, controller; test 201, invalid input, duplicate email and stored hash. Next login, sessions, verification, password and profile.
Only implement the requested increment. Report tests and blockers.
