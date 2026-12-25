---
name: notification-service
description: Use for LifeVault notification-service implementation, debugging, tests or API design only.
---

# notification-service
Read ../lifevault-core/SKILL.md first if not already loaded.

## Scope
Email and in-app notifications; expiry/renewal/invitation/sharing/security alerts; preferences, read/unread, history, delivery status, retries; SMTP or email provider.

## Ownership
Port: 8088. Database: lifevault_notification_local (use _preprod and _prod for other environments). Baseline tables: notification_preferences, notification_jobs, notifications. New tables require explicit migration/design; never query another service database.

## Requirements
FR-NOTIF-01; FR-EXP-03; AC-10. Planned, not implemented.

## API contracts
Propose notification list/read/preferences contracts when requested.. Paths shown with proposed v1 prefix; preserve existing contracts.

## Integration
Consume Identity, Vault, Sharing and Lifecycle events; publish delivery outcomes; Audit operational failures.

## Invariants
Durable idempotency keys, bounded retries/backoff, safe failure state; minimize sensitive content; enforce recipient ownership; avoid promising exactly-once email delivery.

## Implementation and tests
Start in-app notifications and preferences; then email and retry. Test duplicate events, provider failure and cross-user denial.
Only implement the requested increment. Report tests and blockers.
