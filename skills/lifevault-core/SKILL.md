---
name: lifevault-core
description: Shared LifeVault engineering rules. Use for any LifeVault implementation task.
---

# LifeVault shared engineering rules
- Java 21, Spring Boot, Maven, PostgreSQL, Spring Security; inspect existing pom.xml for compatible versions. React/TypeScript frontend is separate. Do not upgrade dependencies without request.
- One service owns its database; no cross-service SQL, foreign keys or shared JPA entities. REST for synchronous calls; RabbitMQ for async when needed. Use timeouts, idempotency and durable outbox when reliable publication is required.
- Use controller, DTO, service, repository, entity, security, exception layers as appropriate. Validate inputs; never expose entities, secrets or sensitive data in errors/logs. Follow existing naming and API contracts; proposed new APIs use /api/v1.
- Local application.properties; application-preprod.properties and application-prod.properties override via environment variables. Separate DBs and credentials. Flyway migrations; ddl-auto=validate for deployed environments. Never edit an applied migration.
- Default deny; authenticate and authorize resources server-side. JWT signature, issuer, audience and expiry validation; never trust client-supplied identity. HTTPS in deployed environments.
- Tests: unit business rules, PostgreSQL integration, negative authorization, validation and failure paths. Run Maven tests; report actual results, not assumed success. Keep health/logs safe and correlation IDs consistent.
- Version per service in pom.xml: X.Y.Z-SNAPSHOT during development, stable X.Y.Z after testing; Git tag per service; promote same tested artifact from preprod to prod. Do not bump version unless requested.
- Token budget: read only this shared skill, selected service skill and relevant code/contracts. Search before opening files. Implement only requested feature; avoid full repository dumps, unrelated refactors and speculative dependencies. Ask only blocking questions. Return changed files, tests and unresolved issues; explain new concepts briefly for a fresher.
