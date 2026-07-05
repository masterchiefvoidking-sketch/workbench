import { createId, nowIso } from "@/lib/id";
import type {
  CreateSessionInput,
  SessionChecklistItem,
  SessionStatus,
  WorkSession,
} from "./types";

export function createSession(input: CreateSessionInput): WorkSession {
  const now = nowIso();
  const checklist: SessionChecklistItem[] = (input.checklist ?? []).map(
    (item) => ({
      id: createId(),
      label: item.label,
      completed: false,
    })
  );

  return {
    id: createId(),
    projectId: input.projectId,
    goal: input.goal,
    status: "active",
    checklist,
    notes: "",
    summary: null,
    startedAt: now,
    endedAt: null,
    createdAt: now,
    updatedAt: now,
  };
}

export function endSession(
  session: WorkSession,
  summary: string,
  status: SessionStatus = "completed"
): WorkSession {
  const now = nowIso();
  return {
    ...session,
    status,
    summary,
    endedAt: now,
    updatedAt: now,
  };
}

export function abandonSession(session: WorkSession): WorkSession {
  return endSession(session, session.summary ?? "Session abandoned.", "abandoned");
}

export function updateSessionNotes(
  session: WorkSession,
  notes: string
): WorkSession {
  return {
    ...session,
    notes,
    updatedAt: nowIso(),
  };
}

export function toggleChecklistItem(
  session: WorkSession,
  itemId: string
): WorkSession {
  return {
    ...session,
    checklist: session.checklist.map((item) =>
      item.id === itemId ? { ...item, completed: !item.completed } : item
    ),
    updatedAt: nowIso(),
  };
}

export function isSessionActive(session: WorkSession): boolean {
  return session.status === "active";
}

export function sessionChecklistProgress(session: WorkSession): {
  completed: number;
  total: number;
} {
  const total = session.checklist.length;
  const completed = session.checklist.filter((item) => item.completed).length;
  return { completed, total };
}
