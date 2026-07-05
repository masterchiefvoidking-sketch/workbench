export type GitBranchState = "clean" | "dirty" | "unknown";

export interface GitStatus {
  projectId: string;
  branch: string;
  isRepo: boolean;
  state: GitBranchState;
  ahead: number;
  behind: number;
  stagedCount: number;
  unstagedCount: number;
  untrackedCount: number;
  lastCheckedAt: string;
}

export interface CreateGitStatusInput {
  projectId: string;
  branch?: string;
  isRepo?: boolean;
  state?: GitBranchState;
  ahead?: number;
  behind?: number;
  stagedCount?: number;
  unstagedCount?: number;
  untrackedCount?: number;
}
