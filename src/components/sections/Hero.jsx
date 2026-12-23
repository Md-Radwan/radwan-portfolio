import Image from "next/image";
import { ArrowRight, ArrowUpRight, MapPin } from "lucide-react";
import data from "@/data/data.json";

const focusRing =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background";

const primaryCta =
  "group inline-flex items-center justify-center gap-2 rounded-full bg-brand px-7 py-3.5 text-sm font-semibold text-primary-foreground shadow-[0_0_28px_rgba(198,243,107,0.25)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-brand/90 hover:shadow-[0_0_36px_rgba(198,243,107,0.4)]";

const secondaryCta =
  "inline-flex items-center justify-center gap-2 rounded-full border border-border bg-surface px-7 py-3.5 text-sm font-semibold text-foreground transition-all duration-300 hover:-translate-y-0.5 hover:border-brand/60 hover:text-brand";

export default function Hero() {
  const { profile, socialLinks } = data;

  const initials = profile.name
    .split(" ")
    .map((part) => part[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

  const socials = (socialLinks ?? []).filter((link) => link?.url?.trim());
  const stats = profile.stats ?? [];

  return (
    <section id="home" className="relative overflow-hidden">
      {/* Subtle decorative glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 right-[-10%] size-96 rounded-full bg-brand/10 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-[-20%] left-[-10%] size-96 rounded-full bg-brand-secondary/10 blur-3xl"
      />

      <div className="relative mx-auto w-full max-w-7xl px-5 pt-12 pb-14 sm:px-6 sm:pt-16 lg:px-8 lg:pt-20 lg:pb-20">
        <div className="grid items-center gap-14 lg:grid-cols-[1.1fr_0.9fr] lg:gap-12 xl:gap-20">
          {/* Left column */}
          <div>
            <div className="flex flex-wrap items-center gap-3">
              <p className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-4 py-1.5 font-mono text-[11px] font-medium tracking-[0.18em] text-brand uppercase sm:text-xs">
                <span
                  aria-hidden="true"
                  className="size-1.5 animate-pulse rounded-full bg-brand"
                />
                {profile.title}
              </p>
              {profile.location && (
                <p className="inline-flex items-center gap-1.5 text-sm text-muted-foreground">
                  <MapPin
                    aria-hidden="true"
                    className="size-4 text-brand-secondary"
                  />
                  {profile.location}
                </p>
              )}
            </div>

            <h1 className="mt-7 text-4xl leading-[1.05] font-bold tracking-tight text-foreground sm:text-5xl lg:text-6xl">
              Hi, I&apos;m <span className="text-brand">{profile.name}.</span>
            </h1>

            {profile.tagline && (
              <p className="mt-5 max-w-xl font-heading text-xl leading-snug font-semibold text-foreground/90 sm:text-2xl lg:text-[1.7rem]">
                {profile.tagline}
              </p>
            )}

            {profile.summary && (
              <p className="mt-5 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
                {profile.summary}
              </p>
            )}

            <div className="mt-9 flex flex-col gap-4 sm:flex-row">
              <a href="#projects" className={`${primaryCta} ${focusRing}`}>
                Explore My Work
                <ArrowRight
                  aria-hidden="true"
                  className="size-4 transition-transform duration-300 group-hover:translate-x-1"
                />
              </a>
              <a href="#contact" className={`${secondaryCta} ${focusRing}`}>
                Contact Me
              </a>
            </div>

            {socials.length > 0 && (
              <ul
                aria-label="Social links"
                className="mt-10 flex flex-wrap items-center gap-3"
              >
                {socials.map((link) => (
                  <li key={link.id ?? link.label}>
                    <a
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${link.label} (opens in a new tab)`}
                      className={`inline-flex items-center gap-1.5 rounded-full border border-border bg-surface px-4 py-2 text-sm font-medium text-muted-foreground transition-all duration-300 hover:-translate-y-0.5 hover:border-brand/70 hover:text-brand ${focusRing}`}
                    >
                      {link.label}
                      <ArrowUpRight aria-hidden="true" className="size-4" />
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </div>

          {/* Right column: portrait */}
          <div className="relative mx-auto w-full max-w-[26rem] lg:max-w-[30rem]">
            <div
              aria-hidden="true"
              className="absolute -top-6 -left-6 size-36 rounded-full bg-brand-secondary/25 blur-3xl"
            />
            <div
              aria-hidden="true"
              className="absolute -right-6 -bottom-6 size-40 rounded-full bg-brand/20 blur-3xl"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 translate-x-3 translate-y-3 rounded-3xl border border-brand/30 sm:translate-x-4 sm:translate-y-4"
            />

            <div className="relative aspect-[4/5] overflow-hidden rounded-3xl border border-border bg-surface shadow-2xl shadow-black/40">
              {profile.profileImage ? (
                <Image
                  src={profile.profileImage}
                  alt={`Portrait of ${profile.name}`}
                  fill
                  priority
                  sizes="(min-width: 1024px) 480px, (min-width: 640px) 420px, 90vw"
                  className="object-cover object-top"
                />
              ) : (
                <div
                  role="img"
                  aria-label={`Portrait placeholder for ${profile.name}`}
                  className="flex h-full flex-col items-center justify-center gap-4 bg-surface-secondary"
                >
                  <span
                    aria-hidden="true"
                    className="font-heading text-7xl font-bold tracking-tight text-brand sm:text-8xl"
                  >
                    {initials}
                  </span>
                  <span className="font-mono text-xs tracking-widest text-muted-foreground uppercase">
                    {profile.name}
                  </span>
                </div>
              )}

              <p className="absolute bottom-4 left-4 inline-flex max-w-[calc(100%-2rem)] items-center gap-2 rounded-full border border-border/70 bg-background/70 px-4 py-2 font-mono text-xs text-muted-foreground backdrop-blur-md">
                <span
                  aria-hidden="true"
                  className="size-1.5 shrink-0 rounded-full bg-brand"
                />
                <span className="truncate">
                  {profile.name} — {profile.title}
                </span>
              </p>
            </div>
          </div>
        </div>

        {/* Bottom stats */}
        {stats.length > 0 && (
          <ul
            aria-label="Portfolio highlights"
            className="mt-14 grid grid-cols-3 divide-x divide-border border-t border-border pt-8 lg:mt-20"
          >
            {stats.map((stat) => (
              <li key={stat.label} className="px-4 first:pl-0 sm:px-6">
                <p className="font-heading text-xl font-bold text-foreground sm:text-3xl">
                  {stat.value}
                </p>
                <p className="mt-1.5 text-[11px] leading-snug text-muted-foreground sm:text-sm">
                  {stat.label}
                </p>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
