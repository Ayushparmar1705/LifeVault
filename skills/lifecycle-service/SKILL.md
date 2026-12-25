---
name: lifecycle-service
description: Use for LifeVault lifecycle-service implementation, debugging, tests or API design only.
---

# lifecycle-service
Read ../lifevault-core/SKILL.md first if not already loaded.

## Scope
Track confirmed issue/expiry dates; upcoming/expired status; configurable offsets/channels; create/assign/update/complete renewal tasks; renewal schedules and idempotent reminder generation.

## Ownership
Port: 8087. Database: lifevault_lifecycle_local (use _preprod and _prod for other environments). Baseline tables: document_expiry_rules, renewal_tasks. New tables require explicit migration/design; never query another service database.

## Requirements
FR-EXP-01–03; FR-TASK-01; AC-09–11. Planned, not implemented.

## API contracts
GET /api/v1/expiry/upcoming, /expired; POST/GET /api/v1/renewal-tasks; PUT /api/v1/renewal-tasks/{id}. Paths shown with proposed v1 prefix; preserve existing contracts.

## Integration
Document confirmed dates and state; Vault/Sharing authorization; Notification delivery requests and outcomes; Audit.

## Invariants
Never schedule from unconfirmed OCR; explicit timezone/date semantics; deduplicate per rule/date/channel; cancel stale reminders on changed dates; verify assignee access.

## Implementation and tests
Start expiry queries; then rules, scheduler and renewal tasks. Test date boundaries, repeated scheduler runs and changed expiry.
Only implement the requested increment. Report tests and blockers.
