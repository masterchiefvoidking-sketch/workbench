import { describe, expect, it } from "vitest";
import {
  activateProject,
  archiveProject,
  createProject,
  isProjectActive,
  pauseProject,
} from "@/domain/projects/lifecycle";

describe("project lifecycle", () => {
  it("creates a project with defaults", () => {
    const project = createProject({ name: "Test Project" });
    expect(project.id).toBeTruthy();
    expect(project.name).toBe("Test Project");
    expect(project.status).toBe("active");
    expect(project.createdAt).toBe(project.updatedAt);
  });

  it("transitions project status", () => {
    const project = createProject({ name: "Lifecycle" });
    const paused = pauseProject(project);
    expect(paused.status).toBe("paused");
    expect(paused.updatedAt).toMatch(/^\d{4}-\d{2}-\d{2}T/);

    const active = activateProject(paused);
    expect(active.status).toBe("active");
    expect(isProjectActive(active)).toBe(true);

    const archived = archiveProject(active);
    expect(archived.status).toBe("archived");
    expect(isProjectActive(archived)).toBe(false);
  });
});
