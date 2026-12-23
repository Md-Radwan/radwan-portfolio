import TechnologyIcon from "@/components/shared/TechnologyIcon";
import data from "@/data/data.json";

export default function TechStack() {
  const categories = data.skills ?? [];

  return (
    <section
      id="skills"
      className="relative scroll-mt-24 overflow-hidden border-t border-border/60"
    >
      {/* Subtle decorative glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 right-[-10%] size-96 rounded-full bg-brand-secondary/10 blur-3xl"
      />

      <div className="relative mx-auto w-full max-w-7xl px-5 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
        <p className="flex items-center gap-3 font-mono text-xs font-medium tracking-[0.2em] text-brand uppercase">
          <span aria-hidden="true" className="h-px w-10 bg-brand" />
          My Tech Stack
        </p>

        <h2 className="mt-5 font-heading text-3xl leading-[1.15] font-bold tracking-tight text-foreground sm:text-4xl lg:text-[2.75rem]">
          Technologies I work with.
        </h2>

        <p className="mt-4 max-w-2xl leading-relaxed text-muted-foreground sm:text-lg">
          I work with modern technologies and tools to build responsive,
          scalable, and user-friendly web applications. Here are the
          technologies I use throughout my development journey.
        </p>

        {categories.length > 0 && (
          <div className="mt-12 columns-1 gap-10 sm:mt-14 md:columns-2">
            {categories.map((category) => (
              <div key={category.category} className="mb-10 break-inside-avoid">
                <h3 className="flex items-center gap-4 font-heading text-lg font-semibold text-foreground sm:text-xl">
                  <span className="flex items-center gap-3">
                    <span
                      aria-hidden="true"
                      className="h-5 w-1 rounded-full bg-brand"
                    />
                    {category.category}
                  </span>
                  <span aria-hidden="true" className="h-px flex-1 bg-border" />
                </h3>

                <ul className="mt-5 grid grid-cols-2 gap-3 sm:gap-4">
                  {(category.items ?? []).map((item) => (
                    <li key={`${category.category}-${item.name}`}>
                      <div className="flex h-full flex-col items-center rounded-2xl border border-border bg-surface px-3 py-5 text-center transition-all duration-300 hover:-translate-y-0.5 hover:border-brand/50 hover:bg-surface-secondary sm:py-6">
                        <TechnologyIcon
                          icon={item.icon}
                          name={item.name}
                          className="size-7 sm:size-8"
                        />
                        <p className="mt-3 font-heading text-sm leading-tight font-semibold text-foreground sm:text-[15px]">
                          {item.name}
                        </p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
