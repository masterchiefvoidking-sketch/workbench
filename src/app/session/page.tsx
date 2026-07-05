import { Panel } from "@/components/Panel";
import { SeedBanner } from "@/components/SeedBanner";
import { StatusBadge } from "@/components/StatusBadge";
import {
  getActiveSession,
  getCurrentProject,
  getProjectById,
  getSeedData,
} from "@/lib/storage";

export default function SessionPage() {
  const data = getSeedData();
  const activeSession = getActiveSession(data);
  const project = activeSession
    ? getProjectById(data, activeSession.projectId)
    : getCurrentProject(data);

  return (
    <div>
      <header className="mb-6">
        <h1 className="text-2xl font-bold text-zinc-900">Work Session</h1>
        <p className="mt-1 text-sm text-zinc-600">
          Focus on one goal. Track progress. End with a summary.
        </p>
      </header>

      <SeedBanner />

      {activeSession ? (
        <div className="space-y-4">
          <Panel title="Active Session">
            <div className="space-y-2">
              <p className="text-sm text-zinc-500">
                Project: {project?.name ?? "Unknown"}
              </p>
              <p className="text-lg font-medium text-zinc-900">
                {activeSession.goal}
              </p>
              <StatusBadge label={activeSession.status} tone="info" />
            </div>
          </Panel>

          <Panel title="Checklist">
            <ul className="space-y-2">
              {activeSession.checklist.map((item) => (
                <li key={item.id} className="flex items-center gap-2 text-sm">
                  <span
                    className={
                      item.completed ? "text-green-600" : "text-zinc-400"
                    }
                  >
                    {item.completed ? "✓" : "○"}
                  </span>
                  <span
                    className={
                      item.completed
                        ? "text-zinc-500 line-through"
                        : "text-zinc-900"
                    }
                  >
                    {item.label}
                  </span>
                </li>
              ))}
            </ul>
          </Panel>

          <Panel title="Session Notes">
            <p className="text-sm text-zinc-600">
              {activeSession.notes || "No notes yet."}
            </p>
          </Panel>

          <Panel title="End Session">
            <p className="text-sm text-zinc-500">
              Session ending is not yet interactive. When implemented, you will
              write a summary and mark the session complete.
            </p>
          </Panel>
        </div>
      ) : (
        <Panel title="Start Session">
          <p className="mb-3 text-sm text-zinc-600">
            No active session. Starting a session is not yet interactive — seed
            data includes one active session for demonstration.
          </p>
          <div className="rounded border border-dashed border-zinc-300 p-4 text-sm text-zinc-500">
            <p className="font-medium text-zinc-700">Session goal (placeholder)</p>
            <p className="mt-1">Define what you intend to accomplish.</p>
          </div>
        </Panel>
      )}

      {data.sessions
        .filter((session) => session.status === "completed")
        .map((session) => (
          <Panel key={session.id} title="Completed Session Summary">
            <p className="text-sm font-medium text-zinc-900">{session.goal}</p>
            <p className="mt-2 text-sm text-zinc-600">{session.summary}</p>
          </Panel>
        ))}
    </div>
  );
}
