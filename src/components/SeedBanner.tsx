import { SEED_LABEL } from "@/lib/storage";

export function SeedBanner() {
  return (
    <div
      className="mb-6 rounded-md border border-amber-200 bg-amber-50 px-4 py-2 text-sm text-amber-900"
      role="status"
    >
      <strong>{SEED_LABEL}:</strong> All data shown is local seed data. No real
      repositories or cloud services are connected.
    </div>
  );
}
