# Architecture

## Overview

workbench is a Next.js App Router application with a domain-driven source layout. Data is local-first using in-memory seed fixtures until file-backed persistence is implemented.

```
src/
  app/           # Next.js routes (UI pages)
  components/    # Shared UI components
  domain/        # Business logic by domain
    projects/
    sessions/
    tasks/
    files/
    notes/
    verification/
    git/
  lib/           # Cross-cutting utilities (id, settings, storage)
  test/          # Vitest smoke tests
```

## Domain model

| Type | Key fields | Lifecycle |
|------|-----------|-----------|
| `Project` | id, name, description, status | active → paused → archived |
| `WorkSession` | id, projectId, goal, checklist, notes, summary | active → completed / abandoned |
| `Task` | id, projectId, title, status, priority | open → in_progress → done / cancelled |
| `WorkspaceFile` | id, projectId, name, path, kind | created, referenced |
| `Note` | id, projectId, title, body | created, updated |
| `VerificationRun` | id, projectId, label, command, status, output | pending → running → passed / failed |
| `GitStatus` | projectId, branch, state, counts | snapshot, refreshed |
| `WorkbenchSettings` | currentProjectId, theme, localOnly | updated |

## Data flow

```
Seed fixtures (lib/storage.ts)
        ↓
  Domain helpers (domain/*/lifecycle.ts)
        ↓
  UI pages (app/*)
```

Future persistence layer will sit between domain helpers and storage, replacing seed fixtures with file-backed or browser storage reads/writes.

## UI routes

| Route | Purpose |
|-------|---------|
| `/` | Dashboard: current project, active session, open tasks, recent verification |
| `/projects` | Project list |
| `/projects/[id]` | Project detail: tasks, notes, files, verification, git |
| `/session` | Active session view with goal, checklist, notes |
| `/settings` | Local-only settings display |

## Tech stack

- **Next.js 15** App Router
- **TypeScript** (strict)
- **Tailwind CSS 4**
- **Vitest** for unit/smoke tests
- **ESLint** with Next.js config

No database, auth, cloud, or AI dependencies.

## Testing strategy

Smoke tests validate domain constructors and lifecycle transitions. Build and typecheck serve as integration gates. E2E (Playwright) deferred until interactive flows exist.
