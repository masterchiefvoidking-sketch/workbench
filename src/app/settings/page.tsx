import { Panel } from "@/components/Panel";
import { SeedBanner } from "@/components/SeedBanner";
import { StatusBadge } from "@/components/StatusBadge";
import { getSeedData } from "@/lib/storage";

export default function SettingsPage() {
  const data = getSeedData();
  const { settings } = data;

  return (
    <div>
      <header className="mb-6">
        <h1 className="text-2xl font-bold text-zinc-900">Settings</h1>
        <p className="mt-1 text-sm text-zinc-600">
          Local-only configuration. Nothing leaves your machine.
        </p>
      </header>

      <SeedBanner />

      <div className="space-y-4">
        <Panel title="Storage">
          <div className="space-y-2 text-sm">
            <div className="flex items-center gap-2">
              <span className="text-zinc-700">Mode:</span>
              <StatusBadge label="Local only" tone="success" />
            </div>
            <p className="text-zinc-600">
              Data is stored in memory using seed fixtures. No database, no cloud,
              no authentication.
            </p>
          </div>
        </Panel>

        <Panel title="Appearance">
          <p className="text-sm text-zinc-600">
            Theme: <span className="font-medium text-zinc-900">{settings.theme}</span>
          </p>
          <p className="mt-1 text-xs text-zinc-500">
            Theme switching is not yet interactive.
          </p>
        </Panel>

        <Panel title="Current Project">
          <p className="text-sm text-zinc-600">
            Selected project ID:{" "}
            <code className="rounded bg-zinc-100 px-1 py-0.5 text-xs">
              {settings.currentProjectId ?? "none"}
            </code>
          </p>
        </Panel>

        <Panel title="Data Banner">
          <p className="text-sm text-zinc-600">
            Show seed data banner:{" "}
            {settings.showSeedDataBanner ? "enabled" : "disabled"}
          </p>
        </Panel>
      </div>
    </div>
  );
}
