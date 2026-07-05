import { createId, nowIso } from "@/lib/id";
import type { CreateNoteInput, Note } from "./types";

export function createNote(input: CreateNoteInput): Note {
  const now = nowIso();
  return {
    id: createId(),
    projectId: input.projectId,
    title: input.title,
    body: input.body ?? "",
    createdAt: now,
    updatedAt: now,
  };
}

export function updateNoteBody(note: Note, body: string): Note {
  return {
    ...note,
    body,
    updatedAt: nowIso(),
  };
}
