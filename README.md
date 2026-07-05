# workbench

A focused local-first workspace for doing work.

**workbench** is the desk. You open it. You work. You verify. You leave.

## What workbench is

- A workspace for **projects**, **sessions**, **tasks**, **files**, **notes**, **verification**, and **git-aware status**
- Local-first: data stays on your machine
- Focused: every feature supports planning, performing, verifying, or reviewing work

## What workbench is not

workbench is **not**:

- an AI agent platform
- a memory archive
- a company shell or ecosystem governance tool
- a finance, media, or learning app
- a giant operating system or personality layer

It is a tool for focused work — nothing more.

## Current capabilities

| Area | Status |
|------|--------|
| Dashboard | Shows current project, active session, open tasks, recent verification |
| Projects | List and detail views with tasks, notes, files, verification, git status |
| Sessions | View active session with goal, checklist, notes; see completed summaries |
| Settings | Local-only configuration display |
| Domain types | Project, WorkSession, Task, WorkspaceFile, Note, VerificationRun, GitStatus, WorkbenchSettings |
| Tests | Smoke tests for lifecycle helpers and verification status |

## Local-first status

All data is currently **seed/mock data** stored in memory. There is no database, no cloud sync, and no authentication. A banner on every page labels seed data clearly.

Git status panels show **mock data** — they do not read real repositories yet.

## Mock / seed limitations

- Projects, tasks, sessions, notes, files, and verifications are fixed seed fixtures
- Starting/ending sessions is display-only (not yet interactive)
- Git status does not invoke `git` commands
- Settings changes are not persisted
- No file system integration yet

## Development commands

```bash
npm install
npm run dev        # Start development server (http://localhost:3000)
npm run build      # Production build
npm run lint       # ESLint
npm run typecheck  # TypeScript check
npm test           # Vitest smoke tests
```

## Testing

```bash
npm test
```

Smoke tests cover:

- ID/timestamp helpers
- Project lifecycle (create, pause, activate, archive)
- Task lifecycle (create, start, complete, cancel, filter open)
- Session lifecycle (create, checklist, end, abandon)
- Verification status helpers

## Future integration philosophy

workbench will grow **carefully**:

1. **Local-first always** — file-backed or browser storage before any cloud
2. **Real integrations only when implemented** — no fake live data
3. **One responsibility** — focused work only; reject feature creep
4. **Verify before ship** — verification runs are first-class
5. **Git-aware, not git-dependent** — status panels inform, not orchestrate

See `docs/ROADMAP.md` for planned next steps and `docs/BOUNDARIES.md` for what belongs here.

## Documentation

- [Repository Constitution](docs/REPOSITORY_CONSTITUTION.md)
- [Architecture](docs/ARCHITECTURE.md)
- [Boundaries](docs/BOUNDARIES.md)
- [Roadmap](docs/ROADMAP.md)
- [Decisions](docs/DECISIONS.md)

## License

Private — Generation 2 foundation.
