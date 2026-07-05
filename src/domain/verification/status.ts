import { createId, nowIso } from "@/lib/id";
import type {
  CreateVerificationRunInput,
  VerificationRun,
  VerificationStatus,
} from "./types";

export function createVerificationRun(
  input: CreateVerificationRunInput
): VerificationRun {
  const now = nowIso();
  return {
    id: createId(),
    projectId: input.projectId,
    label: input.label,
    status: "pending",
    command: input.command,
    output: "",
    createdAt: now,
    updatedAt: now,
    completedAt: null,
  };
}

export function startVerification(run: VerificationRun): VerificationRun {
  return {
    ...run,
    status: "running",
    updatedAt: nowIso(),
  };
}

export function completeVerification(
  run: VerificationRun,
  status: Extract<VerificationStatus, "passed" | "failed">,
  output: string
): VerificationRun {
  const now = nowIso();
  return {
    ...run,
    status,
    output,
    updatedAt: now,
    completedAt: now,
  };
}

export function isVerificationComplete(run: VerificationRun): boolean {
  return run.status === "passed" || run.status === "failed";
}

export function verificationStatusLabel(status: VerificationStatus): string {
  switch (status) {
    case "pending":
      return "Pending";
    case "running":
      return "Running";
    case "passed":
      return "Passed";
    case "failed":
      return "Failed";
  }
}

export function verificationStatusTone(
  status: VerificationStatus
): "neutral" | "info" | "success" | "danger" {
  switch (status) {
    case "pending":
      return "neutral";
    case "running":
      return "info";
    case "passed":
      return "success";
    case "failed":
      return "danger";
  }
}
