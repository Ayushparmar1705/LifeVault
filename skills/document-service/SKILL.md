---
name: document-service
description: Use for LifeVault document-service implementation, debugging, tests or API design only.
---

# document-service
Read ../lifevault-core/SKILL.md first if not already loaded.

## Scope
Document CRUD, metadata, owner/vault association, category/folder/tag mapping, archive/soft delete, upload finalization, authorized search/filter/sort/pagination, immutable versions/history/restore, confirmed metadata and dashboard document counts.

## Ownership
Port: 8083. Database: lifevault_document_local (use _preprod and _prod for other environments). Baseline tables: documents, document_versions, document_tag_mappings, document_tags. New tables require explicit migration/design; never query another service database.

## Requirements
FR-DOC-01–06; FR-SEARCH-01–02; FR-VERSION-01–03; AC-05–07,14. Planned, not implemented.

## API contracts
POST/GET /api/v1/documents; GET/PUT/DELETE /api/v1/documents/{id}; POST/GET /api/v1/documents/{id}/versions. Paths shown with proposed v1 prefix; preserve existing contracts.

## Integration
Vault membership; Sharing grants; Storage verified object refs; Intelligence candidates; Lifecycle confirmed dates; Audit.

## Invariants
Exactly one current version; restore without overwriting old bytes; finalize idempotently; filter authorization before pagination/counts; never trust object IDs alone.

## Implementation and tests
Start document metadata and verified upload finalization; then search, versions and archive. Test concurrent version changes, unauthorized discovery and duplicate finalize.
Only implement the requested increment. Report tests and blockers.
