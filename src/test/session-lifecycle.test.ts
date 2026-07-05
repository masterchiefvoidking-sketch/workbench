import { describe, expect, it } from "vitest";
import {
  abandonSession,
  createSession,
  endSession,
  isSessionActive,
  sessionChecklistProgress,
  toggleChecklistItem,
  updateSessionNotes,
} from "@/domain/sessions/lifecycle";

describe("session lifecycle", () => {
  it("creates an active session", () => {
    const session = createSession({
      projectId: "proj-1",
      goal: "Finish docs",
      checklist: [{ label: "Draft" }, { label: "Review" }],
    });
    expect(session.status).toBe("active");
    expect(session.checklist).toHaveLength(2);
    expect(isSessionActive(session)).toBe(true);
  });

  it("tracks checklist progress", () => {
    const session = createSession({
      projectId: "proj-1",
      goal: "Test",
      checklist: [{ label: "A" }, { label: "B" }],
    });
    const itemId = session.checklist[0].id;
    const updated = toggleChecklistItem(session, itemId);
    expect(sessionChecklistProgress(updated)).toEqual({
      completed: 1,
      total: 2,
    });
  });

  it("ends session with summary", () => {
    const session = createSession({
      projectId: "proj-1",
      goal: "Wrap up",
    });
    const withNotes = updateSessionNotes(session, "Good progress.");
    const ended = endSession(withNotes, "Completed goal.");
    expect(ended.status).toBe("completed");
    expect(ended.summary).toBe("Completed goal.");
    expect(ended.endedAt).toBeTruthy();
    expect(isSessionActive(ended)).toBe(false);
  });

  it("abandons session", () => {
    const session = createSession({ projectId: "p", goal: "Stop" });
    const abandoned = abandonSession(session);
    expect(abandoned.status).toBe("abandoned");
  });
});
