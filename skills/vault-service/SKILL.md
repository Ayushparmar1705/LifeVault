---
name: vault-service
description: Use for LifeVault vault-service implementation, debugging, tests or API design only.
---

# vault-service
Read ../lifevault-core/SKILL.md first if not already loaded.

## Scope
Personal/family vault CRUD/archive; invitations accept/reject/expire/revoke; member removal; roles OWNER, ADMIN, MEMBER, CONTRIBUTOR, VIEWER; folders/categories; tag management through Document API.

## Ownership
Port: 8082. Database: lifevault_vault_local (use _preprod and _prod for other environments). Baseline tables: vaults, vault_members, vault_invitations, folders, document_categories. New tables require explicit migration/design; never query another service database.

## Requirements
FR-VAULT-01–04; AC-02–04. Planned, not implemented.

## API contracts
POST/GET /api/v1/vaults; GET /api/v1/vaults/{id}; POST /api/v1/vaults/{id}/invitations; GET /api/v1/vaults/{id}/members; DELETE /api/v1/vaults/{id}/members/{userId}. Paths shown with proposed v1 prefix; preserve existing contracts.

## Integration
Identity for users; Notification for invitations; Document and Sharing consume membership decisions; Audit events.

## Invariants
Active membership on every scoped request; membership alone never grants all document access; protect owner invariants and invitation replay; removal must invalidate effective access.

## Implementation and tests
Start personal vault creation; then family vaults, invitations, roles and organization. Test cross-vault denial and removed members.
Only implement the requested increment. Report tests and blockers.
