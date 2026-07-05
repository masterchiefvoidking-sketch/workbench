export type SessionStatus = "active" | "completed" | "abandoned";

export interface SessionChecklistItem {
  id: string;
  label: string;
  completed: boolean;
}

export interface WorkSession {
  id: string;
  projectId: string;
  goal: string;
  status: SessionStatus;
  checklist: SessionChecklistItem[];
  notes: string;
  summary: string | null;
  startedAt: string;
  endedAt: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface CreateSessionInput {
  projectId: string;
  goal: string;
  checklist?: Array<{ label: string }>;
}
