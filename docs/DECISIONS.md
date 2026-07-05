# Decisions

Architectural and product decisions for workbench, recorded with rationale.

## ADR-001: Local-first with seed data

**Date:** 2026-07-05  
**Status:** Accepted

**Context:** Foundation needs working UI and domain logic without database or file system complexity.

**Decision:** Use in-memory seed fixtures in `src/lib/storage.ts`. Label all data as SEED/MOCK on every page.

**Consequences:** Fast to build and test. Must be replaced with real persistence in Phase 1. No risk of users mistaking mock data for live integrations.

## ADR-002: Domain-driven folder structure

**Date:** 2026-07-05  
**Status:** Accepted

**Context:** Multiple entity types (projects, sessions, tasks, etc.) need clear ownership.

**Decision:** Organize `src/domain/` by entity with `types.ts` and `lifecycle.ts` per domain.

**Consequences:** Easy to find and test business logic. UI stays thin.

## ADR-003: No database in foundation

**Date:** 2026-07-05  
**Status:** Accepted

**Context:** User requirement: "No database yet unless absolutely necessary."

**Decision:** Defer all persistence to Phase 1. Seed data is sufficient for foundation.

**Consequences:** Simpler setup. Migration path needed later.

## ADR-004: Git status as read-only snapshots

**Date:** 2026-07-05  
**Status:** Accepted

**Context:** Git awareness helps focused work without becoming a git client.

**Decision:** `GitStatus` is a snapshot type. Foundation uses mock data. Future implementation reads only; never writes git state.

**Consequences:** Users get context without risk of workbench mutating repositories.

## ADR-005: Vitest over Jest

**Date:** 2026-07-05  
**Status:** Accepted

**Context:** Need fast smoke tests compatible with TypeScript and ESM.

**Decision:** Use Vitest with `environment: "node"` for domain tests.

**Consequences:** No Playwright in foundation. E2E deferred.

## ADR-006: Generation 2 isolation

**Date:** 2026-07-05  
**Status:** Accepted

**Context:** Must not inherit Generation 1 research repo concepts.

**Decision:** No references to BossLady, Factory, Forgina, Citadel, Flippy, or Horizon. workbench is standalone.

**Consequences:** Clean slate. No legacy coupling.
