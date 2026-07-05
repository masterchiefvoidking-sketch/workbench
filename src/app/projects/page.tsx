import Link from "next/link";
import { Panel } from "@/components/Panel";
import { SeedBanner } from "@/components/SeedBanner";
import { StatusBadge } from "@/components/StatusBadge";
import { getSeedData } from "@/lib/storage";

export default function ProjectsPage() {
  const data = getSeedData();

  return (
    <div>
      <header className="mb-6">
        <h1 className="text-2xl font-bold text-zinc-900">Projects</h1>
        <p className="mt-1 text-sm text-zinc-600">
          Local sample projects for focused work.
        </p>
      </header>

      <SeedBanner />

      <div className="space-y-3">
        {data.projects.map((project) => (
          <Panel key={project.id} title={project.name}>
            <p className="text-sm text-zinc-600">{project.description}</p>
            <div className="mt-2 flex items-center gap-3">
              <StatusBadge
                label={project.status}
                tone={project.status === "active" ? "success" : "warning"}
              />
              <Link
                href={`/projects/${project.id}`}
                className="text-sm text-blue-600 hover:underline"
              >
                Open →
              </Link>
            </div>
          </Panel>
        ))}
      </div>
    </div>
  );
}
