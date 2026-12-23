import {
  Brain,
  Building2,
  GraduationCap,
  Lightbulb,
  MapPin,
  BookOpen,
  ShieldCheck,
  Sparkles,
  UserRound,
} from "lucide-react";
import data from "@/data/data.json";

function getInfoIcon(label = "") {
  const text = label.toLowerCase();
  if (text.includes("location")) return MapPin;
  if (text.includes("education")) return GraduationCap;
  if (text.includes("learning")) return Sparkles;
  return UserRound;
}

function getHighlightIcon(title = "") {
  const text = title.toLowerCase();
  if (text.includes("problem") || text.includes("logical") || text.includes("thinking")) {
    return Brain;
  }
  if (text.includes("patience") || text.includes("calm") || text.includes("resilien")) {
    return ShieldCheck;
  }
  if (text.includes("learn") || text.includes("growth") || text.includes("curio")) {
    return BookOpen;
  }
  return Lightbulb;
}

function isCurrentStatus(status = "") {
  return /study|progress|current|ongoing/i.test(status);
}

function SectionSubheading({ children }) {
  return (
    <h3 className="flex items-center gap-3 font-heading text-2xl font-bold text-foreground sm:text-3xl">
      <span aria-hidden="true" className="h-7 w-1 rounded-full bg-brand" />
      {children}
    </h3>
  );
}

export default function About() {
  const { about } = data;
  const infoItems = about.info ?? [];
  const education = about.education ?? [];
  const highlights = about.highlights ?? [];

  return (
    <section id="about" className="relative scroll-mt-24 overflow-hidden border-t border-border/60">
      {/* Subtle violet glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-16 -left-40 size-96 rounded-full bg-brand-secondary/10 blur-3xl"
      />

      <div className="relative mx-auto w-full max-w-7xl px-5 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
        <div className="grid items-start gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
          {/* Left column */}
          <div>
            <p className="flex items-center gap-3 font-mono text-xs font-medium tracking-[0.2em] text-brand uppercase">
              <span aria-hidden="true" className="h-px w-10 bg-brand" />
              About Me
            </p>

            {about.heading && (
              <h2 className="mt-5 font-heading text-3xl leading-[1.15] font-bold tracking-tight text-foreground sm:text-4xl lg:text-[2.75rem]">
                {about.heading}
              </h2>
            )}

            <div className="mt-7 space-y-6">
              {about.description && (
                <p className="text-lg leading-relaxed text-foreground/85">
                  {about.description}
                </p>
              )}

              {about.story && (
                <div>
                  <p className="font-mono text-xs font-medium tracking-[0.18em] text-brand uppercase">
                    My Journey
                  </p>
                  <p className="mt-2.5 leading-relaxed text-muted-foreground">
                    {about.story}
                  </p>
                </div>
              )}

              {about.goal && (
                <div className="border-l-2 border-brand pl-5">
                  <p className="font-mono text-xs font-medium tracking-[0.18em] text-brand uppercase">
                    My Goals
                  </p>
                  <p className="mt-2.5 leading-relaxed text-muted-foreground">
                    {about.goal}
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* Right column: personal information cards */}
          {infoItems.length > 0 && (
            <ul aria-label="Personal information" className="space-y-4 lg:pt-14">
              {infoItems.map((item) => {
                const Icon = getInfoIcon(item.label);
                return (
                  <li
                    key={item.label}
                    className="group flex items-start gap-4 rounded-2xl border border-border bg-surface p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-brand/50 hover:bg-surface-secondary sm:p-6"
                  >
                    <span className="inline-flex size-12 shrink-0 items-center justify-center rounded-xl border border-brand/25 bg-brand/10 text-brand">
                      <Icon aria-hidden="true" className="size-6" />
                    </span>
                    <span>
                      <span className="block font-mono text-[11px] font-medium tracking-[0.18em] text-muted-foreground uppercase">
                        {item.label}
                      </span>
                      <span className="mt-1.5 block font-heading text-base leading-snug font-semibold text-foreground sm:text-lg">
                        {item.value}
                      </span>
                    </span>
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        {/* Education */}
        {education.length > 0 && (
          <div className="mt-16 lg:mt-20">
            <SectionSubheading>Education</SectionSubheading>

            <ol className="relative mt-8 ml-1.5 space-y-6 border-l border-border pl-7 sm:ml-3 sm:pl-9">
              {education.map((entry) => {
                const current = isCurrentStatus(entry.status);
                return (
                  <li key={`${entry.degree}-${entry.institution}`} className="relative">
                    <span
                      aria-hidden="true"
                      className={`absolute top-6 -left-[33px] size-3 rounded-full ring-4 ring-background sm:-left-[41px] ${
                        current ? "bg-brand" : "bg-brand-secondary"
                      }`}
                    />
                    <article className="rounded-2xl border border-border bg-surface p-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-brand/50 sm:p-7">
                      <div className="flex flex-wrap items-start justify-between gap-3">
                        <h4 className="font-heading text-lg font-semibold text-foreground sm:text-xl">
                          {entry.degree}
                        </h4>
                        {entry.status && (
                          <p
                            className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 font-mono text-[11px] font-medium tracking-wider uppercase ${
                              current
                                ? "border-brand/30 bg-brand/10 text-brand"
                                : "border-brand-secondary/30 bg-brand-secondary/10 text-brand-secondary"
                            }`}
                          >
                            <span
                              aria-hidden="true"
                              className={`size-1.5 rounded-full ${
                                current ? "bg-brand" : "bg-brand-secondary"
                              }`}
                            />
                            {entry.status}
                          </p>
                        )}
                      </div>
                      <p className="mt-2 flex items-center gap-2 text-sm text-muted-foreground sm:text-base">
                        <Building2
                          aria-hidden="true"
                          className="size-4 shrink-0 text-brand-secondary"
                        />
                        {entry.institution}
                      </p>
                    </article>
                  </li>
                );
              })}
            </ol>
          </div>
        )}

        {/* Personal highlights */}
        {highlights.length > 0 && (
          <div className="mt-16 lg:mt-20">
            <SectionSubheading>What Programming Has Taught Me</SectionSubheading>

            <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {highlights.map((highlight) => {
                const Icon = getHighlightIcon(highlight.title);
                return (
                  <li key={highlight.title}>
                    <article className="group h-full rounded-2xl border border-border bg-surface p-6 transition-all duration-300 hover:-translate-y-1 hover:border-brand/50 hover:bg-surface-secondary sm:p-7">
                      <span className="inline-flex size-12 items-center justify-center rounded-xl border border-brand/25 bg-brand/10 text-brand transition-colors duration-300 group-hover:border-brand/50">
                        <Icon aria-hidden="true" className="size-6" />
                      </span>
                      <h4 className="mt-5 font-heading text-lg font-semibold text-foreground">
                        {highlight.title}
                      </h4>
                      <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground sm:text-[15px]">
                        {highlight.description}
                      </p>
                    </article>
                  </li>
                );
              })}
            </ul>
          </div>
        )}
      </div>
    </section>
  );
}
