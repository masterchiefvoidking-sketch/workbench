export type VerificationStatus = "pending" | "running" | "passed" | "failed";

export interface VerificationRun {
  id: string;
  projectId: string;
  label: string;
  status: VerificationStatus;
  command: string;
  output: string;
  createdAt: string;
  updatedAt: string;
  completedAt: string | null;
}

export interface CreateVerificationRunInput {
  projectId: string;
  label: string;
  command: string;
}
