---
name: audit-admin-service
description: Use for LifeVault audit-admin-service implementation, debugging, tests or API design only.
---

# project structure
identity-service/
├── .mvn/
├── src/
│   ├── main/
│   │   ├── java/com/lifevault/identity/
│   │   │   ├── Controller/
│   │   │   ├── Dto/
│   │   │   ├── Model/
│   │   │   ├── Repository/
│   │   │   ├── Service/
│   │   │   └── IdentityServiceApplication.java
│   │   └── resources/
│   │       ├── application-preproduction.yml
│   │       ├── application-prod.yml
│   │       └── application.properties
│   └── test/
├── mvnw
├── mvnw.cmd
└── pom.xml

# audit-admin-service
Read ../lifevault-core/SKILL.md first if not already loaded.

## Scope
Append-only sensitive activity history (login, upload/download/delete, shares, permissions, membership, security); platform roles/settings; operational monitoring of users, storage, processing and delivery failures.

## Ownership
Port: 8089. Database: lifevault_audit_local (use _preprod and _prod for other environments). Baseline tables: audit_logs, platform_roles, user_platform_roles, system_settings. New tables require explicit migration/design; never query another service database.

## Requirements
FR-AUDIT-01; FR-ADMIN-01–02; AC-13,15. Planned, not implemented.

## API contracts
Propose restricted audit search and admin operation contracts when requested.. Paths shown with proposed v1 prefix; preserve existing contracts.

## Integration
Consume events from all services; query operational APIs; Identity executes account activation/deactivation.

## Invariants
Actor/action/target/time/outcome/correlation ID; restrict audit access; no raw tokens/document contents; platform admin does not imply document access; audit admin actions.

## Implementation and tests
Start audit event ingestion and restricted timeline; then admin operations. Test append-only behavior, duplicate events and privilege denial.
Only implement the requested increment. Report tests and blockers.



## Code Readability & Beginner-Friendly Development Guidelines

Generate clean, simple, understandable, and maintainable code suitable for a fresher-level Java and Spring Boot developer while following industry-standard development practices.

### Code Generation Rules

- Prioritize readability and simplicity over clever or overly complex implementations.
- Use meaningful and descriptive names for classes, methods, variables, and parameters.
- Follow SOLID principles, DRY, KISS, and separation of concerns without overengineering.
- Follow the existing project folder structure and naming conventions.
- Keep methods small, focused, and responsible for a single operation.
- Prefer straightforward Java syntax over complex Streams, nested lambdas, and chained operations when simpler alternatives improve readability.
- Use constructor injection for dependency management.
- Keep controllers lightweight and implement business logic in the Service layer.
- Use DTOs for API requests and responses instead of exposing database entities directly.
- Implement proper validation, exception handling, logging, and security.
- Avoid unnecessary design patterns, abstractions, interfaces, dependencies, and utility classes.
- Never compromise security or correctness for simplicity.

### Comments and Documentation

- Add meaningful comments to explain complex business logic and important implementation decisions.
- Explain **why** something is implemented rather than commenting on obvious code.
- Use JavaDoc for important public methods where necessary.
- Explain unfamiliar annotations, design patterns, and Spring Boot concepts in simple language.
- Provide practical examples whenever introducing a new technical concept.

### Implementation Approach

- Implement one functionality at a time.
- Explain the implementation approach before generating code.
- Mention which files need to be created or modified and their responsibilities.
- Explain the complete request flow from Controller → Service → Repository → Database → Response.
- Provide clear explanations of important code blocks.
- Include positive and negative test cases.
- Provide sample API requests and responses for Postman testing.
- Do not modify unrelated functionality or introduce unnecessary architectural changes.

### Token Optimization

- Load only the relevant microservice skill and shared core skill.
- Read only files required for the current functionality.
- Avoid regenerating unchanged files.
- Avoid repeating explanations and existing code unnecessarily.
- Keep explanations concise but sufficient for a fresher to understand.

### Primary Objective

The generated code should be easy for me to read, understand, debug, modify, maintain, and explain during technical interviews.

Do not simply generate working code. Help me understand how the code works, why it is implemented that way, and how it fits into the LifeVault microservices architecture.