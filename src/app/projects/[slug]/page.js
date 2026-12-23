import { existsSync } from "node:fs";
import path from "node:path";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ChevronRight,
  ExternalLink,
  FolderGit2,
  Globe,
  ImageIcon,
} from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import TechnologyIcon from "@/components/shared/TechnologyIcon";
import { getAllProjectSlugs, getProjectBySlug } from "@/lib/projects";

// Slugs from data.json are prerendered below. Unknown slugs reach the
// page, fail the lookup, and render the custom not-found.js via
// notFound() with a proper 404 status.
export function generateStaticParams() {
  return getAllProjectSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    return {
      title: "Project Not Found | Md Radwan",
      description:
        "Sorry, the project you're looking for doesn't exist or may have been moved.",
    };
  }

  return {
    title: `${project.title} | Md Radwan`,
    description: project.description,
  };
}

const focusRing =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background";

// Technology display names (from data.json) -> icon slugs understood
// by TechnologyIcon. Unknown names fall back to a derived slug, which
// TechnologyIcon resolves to a Lucide or monogram fallback.
const TECHNOLOGY_ICON_SLUGS = {
  "Next.js": "nextdotjs",
  JavaScript: "javascript",
  TypeScript: "typescript",
  "Tailwind CSS": "tailwindcss",
  MongoDB: "mongodb",
  "Better Auth": "betterauth",
  HeroUI: "heroui",
  daisyUI: "daisyui",
  "Lucide React": "lucidereact",
};

function getTechnologyIconSlug(name) {
  return (
    TECHNOLOGY_ICON_SLUGS[name] ??
    name.toLowerCase().replace(/[^a-z0-9]/g, "")
  );
}

function isValidHttpUrl(value) {
  if (typeof value !== "string" || !value.trim()) return false;
  try {
    const url = new URL(value.trim());
    return url.protocol === "http:" || url.protocol === "https:";
  } catch {
    return false;
  }
}

function projectImageExists(image) {
  if (!image) return false;
  return existsSync(
    path.join(process.cwd(), "public", image.replace(/^\/+/, "")),
  );
}

function DetailHeading({ id, children }) {
  return (
    <h2
      id={id}
      className="flex items-center gap-3 font-heading text-2xl font-bold text-foreground sm:text-3xl"
    >
      <span aria-hidden="true" className="h-7 w-1 rounded-full bg-brand" />
      {children}
    </h2>
  );
}

function ResourceButton({ project, kind }) {
  const isLive = kind === "live";
  const url = isLive ? project.liveUrl : project.githubUrl;
  const label = isLive ? "Live Project" : "GitHub Repository";
  const Icon = isLive ? ExternalLink : FolderGit2;
  const available = isValidHttpUrl(url);

  if (!available) {
    return (
      <span className="flex items-center justify-center gap-2 rounded-full border border-border bg-surface-secondary px-5 py-3.5 text-sm font-medium text-muted-foreground">
        <Globe aria-hidden="true" className="size-4 shrink-0" />
        {label}
        <span className="font-mono text-[10px] tracking-wider text-muted-foreground/80 uppercase">
          Not available yet
        </span>
      </span>
    );
  }

  return (
    <a
      href={url.trim()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Open the ${project.title} ${label.toLowerCase()} (opens in a new tab)`}
      className={
        isLive
          ? `flex items-center justify-center gap-2 rounded-full bg-brand px-5 py-3.5 text-sm font-semibold text-primary-foreground transition-all duration-300 hover:-translate-y-0.5 hover:bg-brand/90 ${focusRing}`
          : `flex items-center justify-center gap-2 rounded-full border border-border bg-background px-5 py-3.5 text-sm font-semibold text-foreground transition-all duration-300 hover:-translate-y-0.5 hover:border-brand/60 hover:text-brand ${focusRing}`
      }
    >
      <Icon aria-hidden="true" className="size-4 shrink-0" />
      {label}
    </a>
  );
}

export default async function ProjectDetailsPage({ params }) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const technologies = project.technologies ?? [];
  const showImage = projectImageExists(project.image);

  return (
    <>
      <Navbar />
      <main className="flex flex-1 flex-col">
        <article className="relative mx-auto w-full max-w-7xl px-5 pt-10 pb-16 sm:px-6 sm:pt-12 lg:px-8 lg:pt-14 lg:pb-20">
          {/* Breadcrumb */}
          <nav aria-label="Breadcrumb">
            <ol className="flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-xs text-muted-foreground sm:text-sm">
              <li>
                <Link
                  href="/"
                  className={`transition-colors hover:text-brand ${focusRing}`}
                >
                  Home
                </Link>
              </li>
              <li aria-hidden="true">
                <ChevronRight className="size-3.5 text-muted-foreground/60" />
              </li>
              <li>
                <Link
                  href="/#projects"
                  className={`transition-colors hover:text-brand ${focusRing}`}
                >
                  Projects
                </Link>
              </li>
              <li aria-hidden="true">
                <ChevronRight className="size-3.5 text-muted-foreground/60" />
              </li>
              <li
                aria-current="page"
                className="max-w-[10rem] truncate font-medium text-foreground sm:max-w-none"
              >
                {project.title}
              </li>
            </ol>
          </nav>

          {/* Project header */}
          <header className="mt-8 max-w-4xl lg:mt-10">
            {project.category && (
              <p className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-4 py-1.5 font-mono text-[11px] font-medium tracking-[0.18em] text-brand uppercase sm:text-xs">
                <span
                  aria-hidden="true"
                  className="size-1.5 rounded-full bg-brand"
                />
                {project.category}
              </p>
            )}
            <h1 className="mt-5 font-heading text-4xl leading-[1.05] font-bold tracking-tight text-foreground sm:text-5xl lg:text-6xl">
              {project.title}
            </h1>
            {project.subtitle && (
              <p className="mt-4 text-lg leading-relaxed text-muted-foreground sm:text-xl">
                {project.subtitle}
              </p>
            )}
          </header>

          {/* Main project image */}
          {showImage ? (
            <div className="relative mt-10 aspect-[16/10] overflow-hidden rounded-3xl border border-border bg-surface shadow-2xl shadow-black/40 lg:mt-12">
              <Image
                src={project.image}
                alt={`Screenshot of the ${project.title} project`}
                fill
                priority
                sizes="(min-width: 1280px) 1216px, (min-width: 1024px) 90vw, 100vw"
                className="object-cover object-top"
              />
            </div>
          ) : (
            <div
              role="img"
              aria-label={`Preview placeholder for ${project.title}`}
              className="relative mt-10 flex aspect-[16/10] flex-col items-center justify-center gap-4 overflow-hidden rounded-3xl border border-border bg-gradient-to-br from-surface-secondary via-surface to-background px-6 text-center lg:mt-12"
            >
              <div
                aria-hidden="true"
                className="absolute -top-16 -right-16 size-56 rounded-full bg-brand-secondary/20 blur-3xl"
              />
              <ImageIcon
                aria-hidden="true"
                className="relative size-12 text-brand-secondary"
              />
              <p className="relative font-heading text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                {project.title}
              </p>
              {project.category && (
                <p className="relative font-mono text-xs tracking-[0.18em] text-muted-foreground uppercase">
                  {project.category}
                </p>
              )}
            </div>
          )}

          {/* Content + resources sidebar */}
          <div className="mt-12 grid items-start gap-12 lg:mt-16 lg:grid-cols-[1fr_340px] lg:gap-14">
            <div className="min-w-0">
              <section aria-labelledby="about-project-heading">
                <DetailHeading id="about-project-heading">
                  About the Project
                </DetailHeading>
                {project.description && (
                  <p className="mt-5 leading-relaxed text-muted-foreground sm:text-lg sm:leading-relaxed">
                    {project.description}
                  </p>
                )}
              </section>

              {technologies.length > 0 && (
                <section
                  aria-labelledby="tech-stack-heading"
                  className="mt-12 lg:mt-14"
                >
                  <DetailHeading id="tech-stack-heading">
                    Main Technology Stack
                  </DetailHeading>
                  <ul className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4">
                    {technologies.map((technology) => (
                      <li key={technology}>
                        <div className="flex h-full flex-col items-center rounded-2xl border border-border bg-surface px-3 py-5 text-center transition-all duration-300 hover:-translate-y-0.5 hover:border-brand/50 hover:bg-surface-secondary">
                          <TechnologyIcon
                            icon={getTechnologyIconSlug(technology)}
                            name={technology}
                            className="size-7 sm:size-8"
                          />
                          <p className="mt-3 font-heading text-sm leading-tight font-semibold text-foreground sm:text-[15px]">
                            {technology}
                          </p>
                        </div>
                      </li>
                    ))}
                  </ul>
                </section>
              )}
            </div>

            <aside
              aria-labelledby="project-resources-heading"
              className="rounded-3xl border border-border bg-surface p-6 sm:p-7 lg:sticky lg:top-24"
            >
              <DetailHeading id="project-resources-heading">
                Project Resources
              </DetailHeading>
              <div className="mt-6 flex flex-col gap-3">
                <ResourceButton project={project} kind="live" />
                <ResourceButton project={project} kind="github" />
              </div>
            </aside>
          </div>

          {/* Back navigation */}
          <div className="mt-14 lg:mt-16">
            <Link
              href="/#projects"
              className={`group inline-flex items-center gap-2 font-heading text-base font-semibold text-foreground transition-colors hover:text-brand ${focusRing}`}
            >
              <ArrowLeft
                aria-hidden="true"
                className="size-4 transition-transform duration-300 group-hover:-translate-x-1"
              />
              Back to All Projects
            </Link>
          </div>
        </article>
      </main>
    </>
  );
}
