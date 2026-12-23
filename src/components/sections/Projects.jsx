import { FolderOpen } from "lucide-react";
import ProjectCard from "@/components/shared/ProjectCard";
import data from "@/data/data.json";

export default function Projects() {
  const featuredProjects = (data.projects ?? []).filter(
    (project) => project.featured,
  );

  return (
    <section
      id="projects"
      className="relative scroll-mt-24 overflow-hidden border-t border-border/60"
    >
      {/* Subtle decorative glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-40 -left-40 size-96 rounded-full bg-brand/10 blur-3xl"
      />

      <div className="relative mx-auto w-full max-w-7xl px-5 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
        <p className="flex items-center gap-3 font-mono text-xs font-medium tracking-[0.2em] text-brand uppercase">
          <span aria-hidden="true" className="h-px w-10 bg-brand" />
          Selected Work
        </p>

        <h2 className="mt-5 font-heading text-3xl leading-[1.15] font-bold tracking-tight text-foreground sm:text-4xl lg:text-[2.75rem]">
          Things I&apos;ve Built.
        </h2>

        <p className="mt-4 max-w-2xl leading-relaxed text-muted-foreground sm:text-lg">
          A collection of projects where I turn ideas into functional,
          user-friendly digital experiences using modern web technologies.
        </p>

        {featuredProjects.length > 0 ? (
          <ul className="mt-12 grid gap-6 sm:mt-14 sm:grid-cols-2 sm:gap-8">
            {featuredProjects.map((project) => (
              <li key={project.id ?? project.slug}>
                <ProjectCard project={project} />
              </li>
            ))}
          </ul>
        ) : (
          <div className="mt-12 rounded-3xl border border-dashed border-border bg-surface px-6 py-14 text-center sm:mt-14">
            <FolderOpen
              aria-hidden="true"
              className="mx-auto size-10 text-brand"
            />
            <p className="mt-4 font-heading text-lg font-semibold text-foreground">
              Projects coming soon
            </p>
            <p className="mt-2 text-sm text-muted-foreground">
              Featured projects will appear here soon.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
