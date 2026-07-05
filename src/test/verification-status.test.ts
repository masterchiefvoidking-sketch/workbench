import { describe, expect, it } from "vitest";
import {
  completeVerification,
  createVerificationRun,
  isVerificationComplete,
  verificationStatusLabel,
  verificationStatusTone,
} from "@/domain/verification/status";

describe("verification status helper", () => {
  it("creates a pending verification run", () => {
    const run = createVerificationRun({
      projectId: "proj-1",
      label: "Build",
      command: "npm run build",
    });
    expect(run.status).toBe("pending");
    expect(isVerificationComplete(run)).toBe(false);
  });

  it("completes verification with output", () => {
    const run = createVerificationRun({
      projectId: "proj-1",
      label: "Test",
      command: "npm test",
    });
    const passed = completeVerification(run, "passed", "All tests passed.");
    expect(passed.status).toBe("passed");
    expect(passed.output).toBe("All tests passed.");
    expect(passed.completedAt).toBeTruthy();
    expect(isVerificationComplete(passed)).toBe(true);
  });

  it("maps status to label and tone", () => {
    expect(verificationStatusLabel("running")).toBe("Running");
    expect(verificationStatusTone("passed")).toBe("success");
    expect(verificationStatusTone("failed")).toBe("danger");
  });
});
