import Link from "next/link";
import { notFound } from "next/navigation";
import { Panel } from "@/components/Panel";
import { SeedBanner } from "@/components/SeedBanner";
import { StatusBadge } from "@/components/StatusBadge";
import { VerificationBadge } from "@/components/VerificationBadge";
import { gitSummary } from "@/domain/git/status";
import {
  getFilesForProject,
  getGitStatusForProject,
  getNotesForProject,
  getProjectById,
  getSeedData,
  getTasksForProject,
  getVerificationsForProject,
} from "@/lib/storage";

interface ProjectDetailPageProps {
  params: Promise<{ id: string }>;
}

export default async function ProjectDetailPage({
  params,
}: ProjectDetailPageProps) {
  const { id } = await params;
  const data = getSeedData();
  const project = getProjectById(data, id);

  if (!project) {
    notFound();
  }

  const tasks = getTasksForProject(data, id);
  const notes = getNotesForProject(data, id);
  const files = getFilesForProject(data, id);
  const verifications = getVerificationsForProject(data, id);
  const gitStatus = getGitStatusForProject(data, id);

  return (
    <div>
      <header className="mb-6">
        <Link href="/projects" className="text-sm text-blue-600 hover:underline">
          ← Projects
        </Link>
        <h1 className="mt-2 text-2xl font-bold text-zinc-900">{project.name}</h1>
        <p className="mt-1 text-sm text-zinc-600">{project.description}</p>
        <div className="mt-2">
          <StatusBadge label={project.status} tone="info" />
        </div>
      </header>

      <SeedBanner />

      <div className="grid gap-4 md:grid-cols-2">
        <Panel title="Tasks">
          {tasks.length > 0 ? (
            <ul className="space-y-2">
              {tasks.map((task) => (
                <li key={task.id} className="flex items-center justify-between text-sm">
                  <span className="text-zinc-900">{task.title}</span>
                  <StatusBadge label={task.status} />
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-sm text-zinc-500">No tasks.</p>
          )}
        </Panel>

        <Panel title="Notes">
          {notes.length > 0 ? (
            <ul className="space-y-3">
              {notes.map((note) => (
                <li key={note.id}>
                  <p className="text-sm font-medium text-zinc-900">{note.title}</p>
                  <p className="text-sm text-zinc-600">{note.body}</p>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-sm text-zinc-500">No notes.</p>
          )}
        </Panel>

        <Panel title="Files">
          {files.length > 0 ? (
            <ul className="space-y-2">
              {files.map((file) => (
                <li key={file.id} className="text-sm">
                  <span className="font-mono text-zinc-900">{file.path}</span>
                  <span className="ml-2 text-zinc-500">({file.kind})</span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-sm text-zinc-500">No files tracked.</p>
          )}
        </Panel>

        <Panel title="Verification">
          {verifications.length > 0 ? (
            <ul className="space-y-3">
              {verifications.map((run) => (
                <li key={run.id}>
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-medium text-zinc-900">
                      {run.label}
                    </span>
                    <VerificationBadge status={run.status} />
                  </div>
                  <p className="font-mono text-xs text-zinc-500">{run.command}</p>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-sm text-zinc-500">No verification runs.</p>
          )}
        </Panel>

        <Panel title="Git Status">
          {gitStatus ? (
            <div className="space-y-1 text-sm">
              <p className="text-zinc-900">{gitSummary(gitStatus)}</p>
              <p className="text-zinc-500">
                staged: {gitStatus.stagedCount} · unstaged: {gitStatus.unstagedCount}{" "}
                · untracked: {gitStatus.untrackedCount}
              </p>
              <p className="text-xs text-zinc-400">
                Last checked: {new Date(gitStatus.lastCheckedAt).toLocaleString()}
              </p>
            </div>
          ) : (
            <p className="text-sm text-zinc-500">No git status available.</p>
          )}
        </Panel>
      </div>
    </div>
  );
}
