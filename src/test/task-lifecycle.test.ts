import { describe, expect, it } from "vitest";
import {
  cancelTask,
  completeTask,
  createTask,
  isTaskOpen,
  openTasks,
  startTask,
} from "@/domain/tasks/lifecycle";

describe("task lifecycle", () => {
  it("creates a task with open status", () => {
    const task = createTask({
      projectId: "proj-1",
      title: "Write tests",
    });
    expect(task.status).toBe("open");
    expect(task.priority).toBe("medium");
    expect(isTaskOpen(task)).toBe(true);
  });

  it("transitions through task states", () => {
    const task = createTask({ projectId: "proj-1", title: "Ship" });
    const inProgress = startTask(task);
    expect(inProgress.status).toBe("in_progress");

    const done = completeTask(inProgress);
    expect(done.status).toBe("done");
    expect(isTaskOpen(done)).toBe(false);

    const cancelled = cancelTask(task);
    expect(cancelled.status).toBe("cancelled");
  });

  it("filters open tasks", () => {
    const tasks = [
      createTask({ projectId: "p", title: "A" }),
      completeTask(createTask({ projectId: "p", title: "B" })),
      startTask(createTask({ projectId: "p", title: "C" })),
    ];
    expect(openTasks(tasks)).toHaveLength(2);
  });
});
