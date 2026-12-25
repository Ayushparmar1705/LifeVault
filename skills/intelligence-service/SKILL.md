---
name: intelligence-service
description: Use for LifeVault intelligence-service implementation, debugging, tests or API design only.
---

# intelligence-service
Read ../lifevault-core/SKILL.md first if not already loaded.

## Scope
Async jobs after finalized eligible upload; Tika/PDFBox text extraction and Tesseract OCR; type, holder, document number, issue/expiry date and certificate metadata; confidence, status, retry; authorized human confirmation.

## Ownership
Port: 8085. Database: lifevault_intelligence_local (use _preprod and _prod for other environments). Baseline tables: processing_jobs, extracted_metadata. New tables require explicit migration/design; never query another service database.

## Requirements
FR-META-01–04; AC-08–09. Planned, not implemented.

## API contracts
Propose job status, retry and metadata review endpoints when requested.. Paths shown with proposed v1 prefix; preserve existing contracts.

## Integration
Document finalization event; Storage scoped read; Document receives confirmed metadata; Lifecycle consumes confirmed dates; Audit.

## Invariants
Candidates never authoritative until confirmed; isolate parser resources, cap input/time; no extracted sensitive text in logs; idempotent jobs keyed to version; preserve originals.

## Implementation and tests
Start PDF text extraction job; then OCR, candidate review and retries. Test corrupt files, duplicate jobs and unconfirmed dates.
Only implement the requested increment. Report tests and blockers.
