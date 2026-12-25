---
name: storage-service
description: Use for LifeVault storage-service implementation, debugging, tests or API design only.
---

# storage-service
Read ../lifevault-core/SKILL.md first if not already loaded.

## Scope
Private S3-compatible object storage; upload/download intents and temporary URLs; actual content/type/size validation; checksum and scoped duplicate detection; verified finalization; cleanup and deletion; failure recovery.

## Ownership
Port: 8084. Database: lifevault_storage_local (use _preprod and _prod for other environments). Baseline tables: storage_objects. New tables require explicit migration/design; never query another service database.

## Requirements
FR-DOC-01–03,06; AC-05–06,15. Planned, not implemented.

## API contracts
Propose upload-intent, finalize and download authorization contracts only when requested; no finalized endpoint catalogue in architecture.. Paths shown with proposed v1 prefix; preserve existing contracts.

## Integration
Document owns logical records; Vault/Sharing authorization via trusted contracts; Intelligence receives narrowly scoped read access.

## Invariants
No file bytes in PostgreSQL; private buckets; short-lived scoped URLs; verify object size/checksum; prevent cross-vault dedup leaks; do not delete referenced objects. Revocation cannot recall already downloaded bytes or necessarily invalidate issued signed URLs.

## Implementation and tests
Start private upload and verified object reference; test invalid content, oversize, unauthorized download, retry and orphan cleanup.
Only implement the requested increment. Report tests and blockers.
