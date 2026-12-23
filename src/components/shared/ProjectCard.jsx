import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, ImageIcon } from "lucide-react";

const focusRing =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background";

/**
 * Reusable featured-project card. Displays only the project image,
 * title, and a View Details link to /projects/[slug].
 */
export default function ProjectCard({ project }) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-border bg-surface transition-all duration-300 hover:-translate-y-1 hover:border-brand/50 hover:bg-surface-secondary">
      <div className="relative aspect-[16/10] overflow-hidden bg-surface-secondary">
        {project.image ? (
          <Image
            src={project.image}
            alt={`Screenshot of the ${project.title} project`}
            fill
            sizes="(min-width: 1024px) 620px, (min-width: 640px) 50vw, 100vw"
            className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div
            role="img"
            aria-label={`Preview placeholder for ${project.title}`}
            className="flex h-full flex-col items-center justify-center gap-3 bg-surface-secondary px-6 text-center"
          >
            <ImageIcon
              aria-hidden="true"
              className="size-10 text-brand-secondary"
            />
            <span className="font-heading text-lg font-semibold text-foreground">
              {project.title}
            </span>
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <h3 className="font-heading text-xl font-semibold text-foreground sm:text-2xl">
          {project.title}
        </h3>

        <div className="mt-auto pt-5">
          <Link
            href={`/projects/${project.slug}`}
            aria-label={`View details for the ${project.title} project`}
            className={`inline-flex items-center gap-1.5 rounded-full bg-brand px-5 py-2.5 text-sm font-semibold text-primary-foreground transition-all duration-300 hover:bg-brand/90 ${focusRing}`}
          >
            View Details
            <ArrowUpRight
              aria-hidden="true"
              className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </Link>
        </div>
      </div>
    </article>
  );
}
