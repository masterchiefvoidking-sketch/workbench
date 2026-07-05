# Repository Constitution

## 1. What is this repo's single responsibility?

**Focused work.**

workbench is a local-first workspace where a user plans, performs, verifies, and reviews work on projects. Every feature must directly support that cycle.

## 2. What does it consume?

- Local file system (future)
- Git repository metadata (future, read-only)
- User input (goals, tasks, notes, session summaries)
- Verification command output (future)

Currently consumes only in-memory seed data.

## 3. What does it produce?

- Structured work artifacts: projects, sessions, tasks, notes, file references
- Verification run records with status and output
- Git status snapshots for context
- Session summaries for review

## 4. What does it explicitly not own?

- AI reasoning or agent orchestration
- Long-term memory archives
- Authentication or cloud accounts
- Finance, media, learning, or social systems
- Ecosystem governance or company shells
- Real-time collaboration or chat

## 5. What would be lost if it disappeared?

Users would lose their focused workspace for tracking active projects, sessions, tasks, and verification — the "desk" where work happens. No other system in Generation 2 is responsible for this scope.

## 6. How is it tested?

- **Vitest smoke tests** for domain lifecycle helpers and verification status
- **TypeScript** strict mode for compile-time safety
- **ESLint** for code quality
- **Production build** (`npm run build`) as integration check
- Future: Playwright E2E when safe and valuable

## 7. How will it stay non-bloated?

1. **First Law**: If a feature does not help plan, perform, verify, or review work, it does not belong.
2. **Boundaries document**: Explicit allowed/forbidden list reviewed before every feature.
3. **No premature integration**: Real features only when implemented; no fake live data.
4. **Local-first default**: No database, auth, or cloud until absolutely necessary.
5. **Decision log**: Every significant choice recorded in `docs/DECISIONS.md` with rationale.
