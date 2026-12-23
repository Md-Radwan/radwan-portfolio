import {
  Briefcase,
  Building2,
  Calendar,
  Check,
  Clock,
  GraduationCap,
} from "lucide-react";
import data from "@/data/data.json";

function parseStartDate(value) {
  const timestamp = Date.parse(value ?? "");
  return Number.isNaN(timestamp) ? 0 : timestamp;
}

function isInternship(entry) {
  return /intern/i.test(`${entry.type ?? ""} ${entry.position ?? ""}`);
}

function getCompanyInitials(company = "") {
  const words = company.trim().split(/\s+/).filter(Boolean);
  if (words.length > 1) {
    return words
      .slice(0, 2)
      .map((word) => word[0])
      .join("")
      .toUpperCase();
  }
  return company.trim().slice(0, 2).toUpperCase();
}

export default function Experience() {
  const experiences = [...(data.experience ?? [])].sort(
    (a, b) => parseStartDate(b.startDate) - parseStartDate(a.startDate),
  );

  return (
    <section
      id="experience"
      className="relative scroll-mt-24 overflow-hidden border-t border-border/60"
    >
      <div className="relative mx-auto w-full max-w-7xl px-5 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
        <p className="flex items-center gap-3 font-mono text-xs font-medium tracking-[0.2em] text-brand uppercase">
          <span aria-hidden="true" className="h-px w-10 bg-brand" />
          My Journey
        </p>

        <h2 className="mt-5 font-heading text-3xl leading-[1.15] font-bold tracking-tight text-foreground sm:text-4xl lg:text-[2.75rem]">
          Experience that shapes my journey.
        </h2>

        <p className="mt-4 max-w-2xl leading-relaxed text-muted-foreground sm:text-lg">
          Every opportunity has helped me develop my technical skills, gain
          practical experience, and grow as a developer. Here&apos;s a look at
          my professional journey so far.
        </p>

        {experiences.length > 0 ? (
          <ol className="relative mt-10 ml-2 space-y-8 border-l border-border pl-8 sm:ml-3 sm:pl-14 lg:mt-12">
            {experiences.map((entry) => {
              const internship = isInternship(entry);
              const NodeIcon = internship ? GraduationCap : Briefcase;

              return (
                <li
                  key={entry.id ?? `${entry.company}-${entry.position}`}
                  className="relative"
                >
                  <span
                    aria-hidden="true"
                    className={`absolute top-6 -left-[53px] inline-flex size-11 items-center justify-center rounded-full border ring-4 ring-background sm:-left-[77px] ${
                      internship
                        ? "border-brand-secondary/40 bg-surface text-brand-secondary"
                        : "border-brand/40 bg-surface text-brand"
                    }`}
                  >
                    <NodeIcon className="size-5" />
                  </span>

                  <article className="rounded-3xl border border-border bg-surface p-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-brand/50 hover:bg-surface-secondary sm:p-7">
                    <div className="flex items-start gap-4">
                      <span
                        aria-hidden="true"
                        className={`inline-flex size-12 shrink-0 items-center justify-center rounded-2xl border font-heading text-base font-bold ${
                          internship
                            ? "border-brand-secondary/30 bg-brand-secondary/10 text-brand-secondary"
                            : "border-brand/30 bg-brand/10 text-brand"
                        }`}
                      >
                        {getCompanyInitials(entry.company)}
                      </span>

                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-start justify-between gap-x-4 gap-y-2">
                          <h3 className="font-heading text-xl font-bold text-foreground sm:text-2xl">
                            {entry.position}
                          </h3>
                          {entry.type && (
                            <span
                              className={`inline-flex shrink-0 items-center rounded-full border px-3 py-1 font-mono text-[11px] font-medium tracking-wider uppercase ${
                                internship
                                  ? "border-brand-secondary/30 bg-brand-secondary/10 text-brand-secondary"
                                  : "border-brand/30 bg-brand/10 text-brand"
                              }`}
                            >
                              {entry.type}
                            </span>
                          )}
                        </div>

                        <p className="mt-1.5 flex items-center gap-2 font-heading text-base font-semibold text-foreground/90">
                          <Building2
                            aria-hidden="true"
                            className="size-4 shrink-0 text-brand-secondary"
                          />
                          {entry.company}
                        </p>

                        <div className="mt-2.5 flex flex-wrap items-center gap-x-5 gap-y-1.5 text-sm text-muted-foreground">
                          <span className="inline-flex items-center gap-1.5">
                            <Calendar
                              aria-hidden="true"
                              className="size-4 shrink-0 text-brand"
                            />
                            {entry.startDate}
                            {entry.endDate && (
                              <>
                                <span aria-hidden="true">—</span>
                                {entry.endDate}
                              </>
                            )}
                          </span>
                          {entry.duration && (
                            <span className="inline-flex items-center gap-1.5">
                              <Clock
                                aria-hidden="true"
                                className="size-4 shrink-0 text-brand"
                              />
                              {entry.duration}
                            </span>
                          )}
                        </div>
                      </div>
                    </div>

                    {entry.description && (
                      <p className="mt-5 leading-relaxed text-muted-foreground">
                        {entry.description}
                      </p>
                    )}

                    {entry.responsibilities?.length > 0 && (
                      <ul
                        aria-label={`Responsibilities at ${entry.company}`}
                        className="mt-5 space-y-2.5"
                      >
                        {entry.responsibilities.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-2.5 text-[15px] leading-relaxed text-foreground/85 sm:text-base"
                          >
                            <Check
                              aria-hidden="true"
                              className="mt-1 size-4 shrink-0 text-brand"
                            />
                            {item}
                          </li>
                        ))}
                      </ul>
                    )}

                    {entry.technologies?.length > 0 && (
                      <ul
                        aria-label={`Technologies used at ${entry.company}`}
                        className="mt-6 flex flex-wrap gap-2 border-t border-border/60 pt-5"
                      >
                        {entry.technologies.map((technology) => (
                          <li
                            key={technology}
                            className="rounded-full border border-border bg-surface-secondary px-3 py-1 text-xs font-medium text-muted-foreground"
                          >
                            {technology}
                          </li>
                        ))}
                      </ul>
                    )}
                  </article>
                </li>
              );
            })}
          </ol>
        ) : (
          <div className="mt-12 rounded-3xl border border-dashed border-border bg-surface px-6 py-14 text-center sm:mt-14">
            <Briefcase
              aria-hidden="true"
              className="mx-auto size-10 text-brand"
            />
            <p className="mt-4 font-heading text-lg font-semibold text-foreground">
              Experience coming soon
            </p>
            <p className="mt-2 text-sm text-muted-foreground">
              Professional experience will appear here soon.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
