---
name: api-gateway
description: Use for LifeVault api-gateway implementation, debugging, tests or API design only.
---

# api-gateway
Read ../lifevault-core/SKILL.md first if not already loaded.

## Scope
Spring Cloud Gateway routing, authentication filters, rate limiting, CORS, correlation IDs and safe error handling.

## Ownership
Port: 8080. Database: None. Baseline tables: None. New tables require explicit migration/design; never query another service database.

## Requirements
NFR-SEC-01,05; NFR-OBS-01–02. Planned, not implemented.

## API contracts
Route existing /api/v1 paths to owning services; do not invent public endpoints or expose internal routes.. Paths shown with proposed v1 prefix; preserve existing contracts.

## Integration
Routes to all business services; Identity provides JWT verification material.

## Invariants
Validate tokens on protected routes; explicit public allowlist; strip spoofable identity headers; downstream services still enforce authorization; avoid logging credentials; use compatible Spring Cloud BOM.

## Implementation and tests
Start Identity registration route and health; add protected routes with login. Test public allowlist, invalid JWT, route isolation and rate limits.
Only implement the requested increment. Report tests and blockers.
