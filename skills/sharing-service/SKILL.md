---
name: sharing-service
description: Use for LifeVault sharing-service implementation, debugging, tests or API design only.
---

# sharing-service
Read ../lifevault-core/SKILL.md first if not already loaded.

## Scope
Document grants for view/download/edit/share/delete; secure external links with expiry, recipient restrictions, optional password, access mode/count, revoke, history and access validation.

## Ownership
Port: 8086. Database: lifevault_sharing_local (use _preprod and _prod for other environments). Baseline tables: document_permissions, shared_links, share_access_logs. New tables require explicit migration/design; never query another service database.

## Requirements
FR-PERM-01–02; FR-SHARE-01–04; AC-06,12–13. Planned, not implemented.

## API contracts
Propose grant, link creation/revocation and redemption contracts when requested.. Paths shown with proposed v1 prefix; preserve existing contracts.

## Integration
Vault membership and Document resource state; Storage issues scoped access only after approval; Audit records outcomes.

## Invariants
Cryptographically random tokens stored as hashes; hash passwords; atomic access counts; deny revoked/expired links on every redemption; no vault discovery; view-only cannot prevent screenshots.

## Implementation and tests
Start document grants and authorization tests; then external links. Test concurrent count limit, expiry, revocation, wrong password and cross-vault access.
Only implement the requested increment. Report tests and blockers.
