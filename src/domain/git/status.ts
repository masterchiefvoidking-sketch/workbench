import { nowIso } from "@/lib/id";
import type { CreateGitStatusInput, GitStatus } from "./types";

export function createGitStatus(input: CreateGitStatusInput): GitStatus {
  return {
    projectId: input.projectId,
    branch: input.branch ?? "main",
    isRepo: input.isRepo ?? false,
    state: input.state ?? "unknown",
    ahead: input.ahead ?? 0,
    behind: input.behind ?? 0,
    stagedCount: input.stagedCount ?? 0,
    unstagedCount: input.unstagedCount ?? 0,
    untrackedCount: input.untrackedCount ?? 0,
    lastCheckedAt: nowIso(),
  };
}

export function isGitDirty(status: GitStatus): boolean {
  return (
    status.state === "dirty" ||
    status.stagedCount > 0 ||
    status.unstagedCount > 0 ||
    status.untrackedCount > 0
  );
}

export function gitSummary(status: GitStatus): string {
  if (!status.isRepo) {
    return "Not a git repository (mock data)";
  }
  const parts: string[] = [`on ${status.branch}`];
  if (status.ahead > 0) parts.push(`${status.ahead} ahead`);
  if (status.behind > 0) parts.push(`${status.behind} behind`);
  if (isGitDirty(status)) parts.push("dirty");
  else parts.push("clean");
  return parts.join(", ");
}
