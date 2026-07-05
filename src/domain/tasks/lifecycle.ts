import { createId, nowIso } from "@/lib/id";
import type { CreateTaskInput, Task, TaskStatus } from "./types";

export function createTask(input: CreateTaskInput): Task {
  const now = nowIso();
  return {
    id: createId(),
    projectId: input.projectId,
    title: input.title,
    description: input.description ?? "",
    status: "open",
    priority: input.priority ?? "medium",
    createdAt: now,
    updatedAt: now,
  };
}

export function updateTaskStatus(task: Task, status: TaskStatus): Task {
  return {
    ...task,
    status,
    updatedAt: nowIso(),
  };
}

export function startTask(task: Task): Task {
  return updateTaskStatus(task, "in_progress");
}

export function completeTask(task: Task): Task {
  return updateTaskStatus(task, "done");
}

export function cancelTask(task: Task): Task {
  return updateTaskStatus(task, "cancelled");
}

export function isTaskOpen(task: Task): boolean {
  return task.status === "open" || task.status === "in_progress";
}

export function openTasks(tasks: Task[]): Task[] {
  return tasks.filter(isTaskOpen);
}
