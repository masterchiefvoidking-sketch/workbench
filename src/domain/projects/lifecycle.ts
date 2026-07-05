import { createId, nowIso } from "@/lib/id";
import type { CreateProjectInput, Project, ProjectStatus } from "./types";

export function createProject(input: CreateProjectInput): Project {
  const now = nowIso();
  return {
    id: createId(),
    name: input.name,
    description: input.description ?? "",
    status: input.status ?? "active",
    createdAt: now,
    updatedAt: now,
  };
}

export function updateProjectStatus(
  project: Project,
  status: ProjectStatus
): Project {
  return {
    ...project,
    status,
    updatedAt: nowIso(),
  };
}

export function archiveProject(project: Project): Project {
  return updateProjectStatus(project, "archived");
}

export function pauseProject(project: Project): Project {
  return updateProjectStatus(project, "paused");
}

export function activateProject(project: Project): Project {
  return updateProjectStatus(project, "active");
}

export function isProjectActive(project: Project): boolean {
  return project.status === "active";
}
