# Roadmap

Ordered by safety and value. Each step builds on the previous without breaking local-first principles.

## Phase 0 — Foundation (current)

- [x] Domain types and lifecycle helpers
- [x] Seed data layer with clear labeling
- [x] Dashboard, projects, session, settings UI
- [x] Smoke tests and verification scripts
- [x] Constitution and boundary documentation

## Phase 1 — Persistence

- [ ] File-backed storage (JSON or SQLite in `.workbench/`)
- [ ] Replace seed fixtures with read/write store
- [ ] Persist settings changes

## Phase 2 — Interactive sessions

- [ ] Start session flow (select project, set goal, define checklist)
- [ ] Toggle checklist items interactively
- [ ] End session with summary write-back

## Phase 3 — Task management

- [ ] Create, edit, complete tasks from UI
- [ ] Filter and sort tasks on project detail

## Phase 4 — Real git status

- [ ] Read actual git state for linked project directories
- [ ] Clearly distinguish real vs. unavailable git data
- [ ] Never mutate git state from workbench

## Phase 5 — Verification runs

- [ ] Execute verification commands locally
- [ ] Capture and store output
- [ ] Display run history per project

## Phase 6 — File references

- [ ] Link project directories on disk
- [ ] List and reference real files
- [ ] No file editing — workbench tracks, not replaces, your editor

## Explicitly not planned

- AI agent integration
- Cloud sync or auth
- Multi-user collaboration
- Finance, media, or learning modules
