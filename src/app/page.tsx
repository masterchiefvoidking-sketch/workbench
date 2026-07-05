import Link from "next/link";
import { Panel } from "@/components/Panel";
import { SeedBanner } from "@/components/SeedBanner";
import { StatusBadge } from "@/components/StatusBadge";
import { VerificationBadge } from "@/components/VerificationBadge";
import { openTasks } from "@/domain/tasks/lifecycle";
import { sessionChecklistProgress } from "@/domain/sessions/lifecycle";
import {
  getActiveSession,
  getCurrentProject,
  getSeedData,
} from "@/lib/storage";

export default function DashboardPage() {
  const data = getSeedData();
  const currentProject = getCurrentProject(data);
  const activeSession = getActiveSession(data);
  const tasks = openTasks(data.tasks);
  const recentVerification = data.verifications[0];

  return (
    <div>
      <header className="mb-6">
        <h1 className="text-2xl font-bold text-zinc-900">Dashboard</h1>
        <p className="mt-1 text-sm text-zinc-600">
          Your focused workspace. Plan, perform, verify, review.
        </p>
      </header>

      <SeedBanner />

      <div className="grid gap-4 md:grid-cols-2">
        <Panel title="Current Project">
          {currentProject ? (
            <div>
              <p className="font-medium text-zinc-900">{currentProject.name}</p>
              <p className="mt-1 text-sm text-zinc-600">
                {currentProject.description}
              </p>
              <div className="mt-2">
                <StatusBadge label={currentProject.status} tone="info" />
              </div>
              <Link
                href={`/projects/${currentProject.id}`}
                className="mt-3 inline-block text-sm text-blue-600 hover:underline"
              >
                View project →
              </Link>
            </div>
          ) : (
            <p className="text-sm text-zinc-500">No project selected.</p>
          )}
        </Panel>

        <Panel title="Active Session">
          {activeSession ? (
            <div>
              <p className="font-medium text-zinc-900">{activeSession.goal}</p>
              <p className="mt-1 text-sm text-zinc-600">
                Checklist:{" "}
                {sessionChecklistProgress(activeSession).completed}/
                {sessionChecklistProgress(activeSession).total} complete
              </p>
              <Link
                href="/session"
                className="mt-3 inline-block text-sm text-blue-600 hover:underline"
              >
                Continue session →
              </Link>
            </div>
          ) : (
            <div>
              <p className="text-sm text-zinc-500">No active session.</p>
              <Link
                href="/session"
                className="mt-2 inline-block text-sm text-blue-600 hover:underline"
              >
                Start a session →
              </Link>
            </div>
          )}
        </Panel>

        <Panel title="Open Tasks">
          {tasks.length > 0 ? (
            <ul className="space-y-2">
              {tasks.slice(0, 5).map((task) => (
                <li key={task.id} className="text-sm">
                  <span className="font-medium text-zinc-900">{task.title}</span>
                  <span className="ml-2 text-zinc-500">({task.status})</span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-sm text-zinc-500">No open tasks.</p>
          )}
        </Panel>

        <Panel title="Recent Verification">
          {recentVerification ? (
            <div>
              <div className="flex items-center gap-2">
                <span className="font-medium text-zinc-900">
                  {recentVerification.label}
                </span>
                <VerificationBadge status={recentVerification.status} />
              </div>
              <p className="mt-1 font-mono text-xs text-zinc-500">
                {recentVerification.command}
              </p>
            </div>
          ) : (
            <p className="text-sm text-zinc-500">No verification runs yet.</p>
          )}
        </Panel>
      </div>
    </div>
  );
}
