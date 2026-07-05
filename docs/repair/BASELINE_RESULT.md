# Baseline Result

**Date:** 2026-07-05  
**Branch:** `cursor/initial-foundation-d869`

## What was built

### Application

- Next.js 15 App Router application with TypeScript and Tailwind CSS 4
- Five UI routes: Dashboard (`/`), Projects (`/projects`), Project Detail (`/projects/[id]`), Session (`/session`), Settings (`/settings`)
- Seed data banner on every page labeling mock data
- Navigation component linking all primary views

### Domain layer (`src/domain/`)

| Domain | Types | Lifecycle helpers |
|--------|-------|-------------------|
| projects | `Project`, `ProjectStatus` | create, pause, activate, archive |
| sessions | `WorkSession`, `SessionChecklistItem` | create, end, abandon, checklist toggle, notes |
| tasks | `Task`, `TaskStatus`, `TaskPriority` | create, start, complete, cancel, open filter |
| files | `WorkspaceFile`, `WorkspaceFileKind` | create |
| notes | `Note` | create, update body |
| verification | `VerificationRun`, `VerificationStatus` | create, start, complete, status helpers |
| git | `GitStatus`, `GitBranchState` | create, dirty check, summary |

### Settings

- `WorkbenchSettings` type with `localOnly: true` enforced

### Storage

- `src/lib/storage.ts` — in-memory seed fixtures with stable IDs
- Helper functions for querying projects, tasks, notes, files, verifications, git status, active session

### Tests (`src/test/`)

- 5 test files, 14 smoke tests covering id helpers, project lifecycle, task lifecycle, session lifecycle, verification status

### Documentation

- `README.md`
- `docs/REPOSITORY_CONSTITUTION.md`
- `docs/ARCHITECTURE.md`
- `docs/BOUNDARIES.md`
- `docs/ROADMAP.md`
- `docs/DECISIONS.md`
- `docs/audits/INITIAL_STATE.md`
- `docs/repair/BASELINE_RESULT.md` (this file)

## Exact command results

### `npm install`

```
added 370 packages, and audited 371 packages in 21s
Exit code: 0
```

### `npm test`

```
 RUN  v3.2.6 /workspace

 ✓ src/test/id.test.ts (2 tests)
 ✓ src/test/session-lifecycle.test.ts (4 tests)
 ✓ src/test/task-lifecycle.test.ts (3 tests)
 ✓ src/test/verification-status.test.ts (3 tests)
 ✓ src/test/project-lifecycle.test.ts (2 tests)

 Test Files  5 passed (5)
      Tests  14 passed (14)
Exit code: 0
```

### `npm run typecheck`

```
> tsc --noEmit
Exit code: 0
```

### `npm run lint`

```
> eslint .
Exit code: 0
```

### `npm run build`

```
   ▲ Next.js 15.5.20
 ✓ Compiled successfully
 ✓ Generating static pages (7/7)

Route (app)
┌ ○ /
├ ○ /_not-found
├ ○ /projects
├ ƒ /projects/[id]
├ ○ /session
└ ○ /settings

Exit code: 0
```

## Known limitations

- All data is seed/mock — no persistence across server restarts
- Session start/end is display-only, not interactive
- Git status panels show mock snapshots, not real `git` output
- Settings cannot be changed from the UI
- No file system integration
- No Playwright E2E tests (deferred until interactive flows exist)
- `npm audit` reports 2 moderate vulnerabilities in transitive dependencies (not addressed in foundation)

## What was deliberately not built

- Database or ORM
- Authentication or cloud accounts
- AI agent integration
- Real git command execution
- File editing or media handling
- Playwright E2E suite
- Interactive CRUD for any entity
- References to Generation 1 research repos

## Next safest step

**Phase 1 — File-backed persistence:**

1. Create `.workbench/` directory convention for local data storage
2. Implement JSON read/write store replacing seed fixtures
3. Persist settings changes
4. Add tests for storage round-trip
5. Keep seed data available as a "load sample data" option, clearly labeled

This step adds real persistence without introducing database, auth, or external dependencies.
