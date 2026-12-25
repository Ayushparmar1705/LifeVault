# LifeVault AI coding skills
11 small skills: shared core, nine business services, gateway. Copy individual skill folders into your coding agent’s supported skills directory (for Codex, commonly `.agents/skills/` at repository root; verify your client). Keep original documentation separately.

Example prompt: `Use lifevault-core and identity-service. Implement only FR-AUTH-01 user registration for v0.1.0-SNAPSHOT. Inspect existing code first; run tests and report changes.`

Load core + one service per task; add another service only for integration contracts. Do not paste all skills into every prompt. Actual token savings depend on the agent and task.

## Source decisions
Architecture document defines microservices; industry document defines requirements and acceptance criteria. The latter originally describes a modular monolith and MySQL; current conversation chooses microservices and PostgreSQL. Use the later choices. Ports, v1 prefix, profile names and Java 21 follow conversation proposals. Tag ownership is assigned to Document (Vault delegates); confirmed document dates owned by Document and used by Lifecycle. Baseline inventory totals 27 tables, excluding future migration additions such as token/outbox tables. No new API paths are finalized for services without source endpoint examples. Security and test guidance are implementation recommendations, not claims of existing code.

Sources: LifeVault_Architecture(1).docx sections 2–7; LifeVault_Industry_Project_Documentation_Styled.docx sections 3–6, 9–12, 14–18 and appendices.
