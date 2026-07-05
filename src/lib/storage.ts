import { createGitStatus } from "@/domain/git/status";
import type { GitStatus } from "@/domain/git/types";
import { createWorkspaceFile } from "@/domain/files/lifecycle";
import type { WorkspaceFile } from "@/domain/files/types";
import { createNote } from "@/domain/notes/lifecycle";
import type { Note } from "@/domain/notes/types";
import { createProject } from "@/domain/projects/lifecycle";
import type { Project } from "@/domain/projects/types";
import { createSession } from "@/domain/sessions/lifecycle";
import type { WorkSession } from "@/domain/sessions/types";
import { createTask } from "@/domain/tasks/lifecycle";
import type { Task } from "@/domain/tasks/types";
import { completeVerification, createVerificationRun } from "@/domain/verification/status";
import type { VerificationRun } from "@/domain/verification/types";
import { createDefaultSettings, type WorkbenchSettings } from "@/lib/settings";

/** Fixed seed IDs for stable mock data across renders */
const SEED = {
  projectAlpha: "seed-project-alpha",
  projectBeta: "seed-project-beta",
  projectGamma: "seed-project-gamma",
  sessionActive: "seed-session-active",
  taskOpen1: "seed-task-open-1",
  taskOpen2: "seed-task-open-2",
  taskDone1: "seed-task-done-1",
  verifyRecent: "seed-verify-recent",
} as const;

function withId<T extends { id: string }>(entity: T, id: string): T {
  return { ...entity, id };
}

function buildSeedProjects(): Project[] {
  const alpha = withId(
    createProject({
      name: "API Refactor",
      description: "Restructure the public API surface for clarity.",
      status: "active",
    }),
    SEED.projectAlpha
  );
  const beta = withId(
    createProject({
      name: "Docs Cleanup",
      description: "Align documentation with current architecture.",
      status: "active",
    }),
    SEED.projectBeta
  );
  const gamma = withId(
    createProject({
      name: "Legacy Migration",
      description: "Archive old patterns and migrate remaining callers.",
      status: "paused",
    }),
    SEED.projectGamma
  );
  return [alpha, beta, gamma];
}

function buildSeedTasks(): Task[] {
  return [
    withId(
      createTask({
        projectId: SEED.projectAlpha,
        title: "Define endpoint contracts",
        description: "Document request/response shapes.",
        priority: "high",
      }),
      SEED.taskOpen1
    ),
    withId(
      createTask({
        projectId: SEED.projectAlpha,
        title: "Update integration tests",
        priority: "medium",
      }),
      SEED.taskOpen2
    ),
    withId(
      createTask({
        projectId: SEED.projectBeta,
        title: "Remove stale README sections",
        priority: "low",
      }),
      "seed-task-beta-1"
    ),
    withId(
      createTask({
        projectId: SEED.projectAlpha,
        title: "Ship v1 migration guide",
        priority: "high",
      }),
      SEED.taskDone1
    ),
  ].map((task) =>
    task.id === SEED.taskDone1 ? { ...task, status: "done" as const } : task
  );
}

function buildSeedSessions(): WorkSession[] {
  const active = withId(
    createSession({
      projectId: SEED.projectAlpha,
      goal: "Finish endpoint contract review",
      checklist: [
        { label: "Review auth endpoints" },
        { label: "Review data endpoints" },
        { label: "Write summary notes" },
      ],
    }),
    SEED.sessionActive
  );
  active.checklist[0].completed = true;

  const completed = createSession({
    projectId: SEED.projectBeta,
    goal: "Clean up top-level docs",
    checklist: [{ label: "Audit README" }, { label: "Update architecture doc" }],
  });
  return [
    active,
    {
      ...completed,
      id: "seed-session-completed",
      status: "completed",
      summary: "README and architecture doc updated.",
      endedAt: completed.updatedAt,
    },
  ];
}

function buildSeedNotes(): Note[] {
  return [
    withId(
      createNote({
        projectId: SEED.projectAlpha,
        title: "Contract decisions",
        body: "Prefer explicit error codes over generic messages.",
      }),
      "seed-note-1"
    ),
    withId(
      createNote({
        projectId: SEED.projectBeta,
        title: "Docs scope",
        body: "Focus on onboarding and verification flows only.",
      }),
      "seed-note-2"
    ),
  ];
}

function buildSeedFiles(): WorkspaceFile[] {
  return [
    withId(
      createWorkspaceFile({
        projectId: SEED.projectAlpha,
        name: "openapi.yaml",
        path: "api/openapi.yaml",
        kind: "config",
      }),
      "seed-file-1"
    ),
    withId(
      createWorkspaceFile({
        projectId: SEED.projectAlpha,
        name: "handlers.ts",
        path: "src/api/handlers.ts",
        kind: "source",
      }),
      "seed-file-2"
    ),
    withId(
      createWorkspaceFile({
        projectId: SEED.projectBeta,
        name: "ARCHITECTURE.md",
        path: "docs/ARCHITECTURE.md",
        kind: "doc",
      }),
      "seed-file-3"
    ),
  ];
}

function buildSeedVerifications(): VerificationRun[] {
  const recent = withId(
    createVerificationRun({
      projectId: SEED.projectAlpha,
      label: "Type check",
      command: "npm run typecheck",
    }),
    SEED.verifyRecent
  );
  return [
    completeVerification(recent, "passed", "tsc --noEmit\nNo errors."),
    completeVerification(
      createVerificationRun({
        projectId: SEED.projectBeta,
        label: "Lint",
        command: "npm run lint",
      }),
      "failed",
      "2 warnings found in docs/"
    ),
  ].map((run, index) => ({
    ...run,
    id: index === 0 ? SEED.verifyRecent : "seed-verify-2",
  }));
}

function buildSeedGitStatuses(): GitStatus[] {
  return [
    createGitStatus({
      projectId: SEED.projectAlpha,
      branch: "feat/api-refactor",
      isRepo: true,
      state: "dirty",
      ahead: 2,
      behind: 0,
      stagedCount: 1,
      unstagedCount: 3,
      untrackedCount: 0,
    }),
    createGitStatus({
      projectId: SEED.projectBeta,
      branch: "main",
      isRepo: true,
      state: "clean",
      ahead: 0,
      behind: 1,
      stagedCount: 0,
      unstagedCount: 0,
      untrackedCount: 0,
    }),
    createGitStatus({
      projectId: SEED.projectGamma,
      isRepo: false,
      state: "unknown",
    }),
  ];
}

export interface WorkbenchData {
  projects: Project[];
  tasks: Task[];
  sessions: WorkSession[];
  notes: Note[];
  files: WorkspaceFile[];
  verifications: VerificationRun[];
  gitStatuses: GitStatus[];
  settings: WorkbenchSettings;
}

export function getSeedData(): WorkbenchData {
  const settings = createDefaultSettings();
  settings.currentProjectId = SEED.projectAlpha;

  return {
    projects: buildSeedProjects(),
    tasks: buildSeedTasks(),
    sessions: buildSeedSessions(),
    notes: buildSeedNotes(),
    files: buildSeedFiles(),
    verifications: buildSeedVerifications(),
    gitStatuses: buildSeedGitStatuses(),
    settings,
  };
}

export function getProjectById(
  data: WorkbenchData,
  projectId: string
): Project | undefined {
  return data.projects.find((project) => project.id === projectId);
}

export function getTasksForProject(data: WorkbenchData, projectId: string): Task[] {
  return data.tasks.filter((task) => task.projectId === projectId);
}

export function getNotesForProject(data: WorkbenchData, projectId: string): Note[] {
  return data.notes.filter((note) => note.projectId === projectId);
}

export function getFilesForProject(
  data: WorkbenchData,
  projectId: string
): WorkspaceFile[] {
  return data.files.filter((file) => file.projectId === projectId);
}

export function getVerificationsForProject(
  data: WorkbenchData,
  projectId: string
): VerificationRun[] {
  return data.verifications.filter((run) => run.projectId === projectId);
}

export function getGitStatusForProject(
  data: WorkbenchData,
  projectId: string
): GitStatus | undefined {
  return data.gitStatuses.find((status) => status.projectId === projectId);
}

export function getActiveSession(data: WorkbenchData): WorkSession | undefined {
  return data.sessions.find((session) => session.status === "active");
}

export function getCurrentProject(data: WorkbenchData): Project | undefined {
  const id = data.settings.currentProjectId;
  if (!id) return undefined;
  return getProjectById(data, id);
}

export const SEED_LABEL = "SEED / MOCK DATA";
