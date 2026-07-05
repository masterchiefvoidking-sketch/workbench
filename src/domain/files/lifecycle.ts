import { createId, nowIso } from "@/lib/id";
import type { CreateWorkspaceFileInput, WorkspaceFile } from "./types";

export function createWorkspaceFile(
  input: CreateWorkspaceFileInput
): WorkspaceFile {
  const now = nowIso();
  return {
    id: createId(),
    projectId: input.projectId,
    name: input.name,
    path: input.path,
    kind: input.kind ?? "other",
    createdAt: now,
    updatedAt: now,
  };
}
