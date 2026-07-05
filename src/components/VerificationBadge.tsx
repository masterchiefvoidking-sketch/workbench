import type { VerificationStatus } from "@/domain/verification/types";
import { verificationStatusLabel, verificationStatusTone } from "@/domain/verification/status";
import { StatusBadge } from "./StatusBadge";

interface VerificationBadgeProps {
  status: VerificationStatus;
}

export function VerificationBadge({ status }: VerificationBadgeProps) {
  return (
    <StatusBadge
      label={verificationStatusLabel(status)}
      tone={verificationStatusTone(status)}
    />
  );
}
