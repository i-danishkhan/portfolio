import { timeline } from "@/content/site";
import { containerClass } from "@/lib/ui";
import { SectionHeading } from "./section-heading";

export function Experience() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="scroll-mt-20 border-b border-line py-20 sm:py-24"
    >
      <div className={containerClass}>
        <SectionHeading
          index="04"
          eyebrow="Experience & Education"
          title="Hackathons and academic timeline."
          id="experience-heading"
          description="Only verified entries from my resume — formal work experience: TODO if applicable."
        />

        <ol className="relative space-y-6 border-l border-line pl-6 sm:pl-8">
          {timeline.map((item, idx) => {
            const isCurrent = item.period.includes("Present");
            return (
              <li
                key={`${item.org}-${item.period}-${idx}`}
                className="relative rounded-xl border border-line bg-surface p-6 transition-colors hover:border-line/70"
              >
                <span
                  aria-hidden="true"
                  className={`absolute top-7 -left-[1.95rem] h-3 w-3 rounded-full border-2 border-background sm:-left-[2.45rem] ${
                    isCurrent ? "bg-accent" : "bg-surface-2 ring-1 ring-line"
                  }`}
                />

                <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className={`rounded border px-2 py-0.5 font-mono text-[10px] tracking-[0.12em] uppercase ${
                          item.kind === "Hackathon"
                            ? "border-accent/40 bg-accent/10 text-accent"
                            : "border-line bg-background text-muted"
                        }`}
                      >
                        {item.kind}
                      </span>
                      <span className="font-mono text-xs text-faint">
                        {item.location}
                      </span>
                    </div>
                    <h3 className="mt-2.5 text-lg font-medium text-foreground">
                      {item.title}
                    </h3>
                    <p className="text-sm text-muted">{item.org}</p>
                  </div>

                  <p className="shrink-0 font-mono text-xs text-muted sm:text-right">
                    {item.period}
                  </p>
                </div>

                {item.points.length > 0 ? (
                  <ul className="mt-4 space-y-1.5 text-sm leading-relaxed text-muted">
                    {item.points.map((point) => (
                      <li key={point} className="flex gap-2.5">
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent/80"
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                ) : null}
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
