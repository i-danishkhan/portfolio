import { site } from "@/content/site";
import { containerClass } from "@/lib/ui";
import { SectionHeading } from "./section-heading";

const facts = [
  { label: "Based in", value: site.location },
  { label: "Timezone", value: site.timezone },
  { label: "Degree", value: "B.E. Software Engineering (Aug 2024 – Present)" },
  { label: "University", value: "NED University of Engineering & Technology" },
  { label: "Academic standing", value: "CGPA 3.88" },
  { label: "Phone", value: site.phoneDisplay, href: `tel:${site.phoneTel}` },
] as const;

export function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="scroll-mt-20 border-b border-line py-20 sm:py-24"
    >
      <div className={containerClass}>
        <SectionHeading
          index="01"
          eyebrow="About"
          title="End-to-end engineering with clean architecture."
          id="about-heading"
        />

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="space-y-5 text-base leading-relaxed text-muted lg:col-span-7 sm:text-[1.0625rem]">
            <p>
              I&apos;m a full-stack developer and Software Engineering undergraduate at
              NED University of Engineering &amp; Technology in Karachi. I enjoy taking
              an idea from schema design and REST APIs through to a responsive React
              interface — shipping products that stay clear, maintainable, and fast.
            </p>
            <p>
              My recent builds center on role-based platforms, real-time messaging over
              WebSockets, H3 geospatial discovery, and AI-assisted workflows using RAG
              and Google Gemini. Alongside coursework, I build and present working
              prototypes under tight deadlines at events like IBA Hackathon 2026 and
              CodeSphere Hackathon 2025.
            </p>
          </div>

          <aside
            aria-label="Quick facts"
            className="rounded-xl border border-line bg-surface p-6 lg:col-span-5"
          >
            <p className="font-mono text-[11px] tracking-[0.14em] text-accent uppercase">
              Snapshot
            </p>
            <dl className="mt-4 divide-y divide-line">
              {facts.map((fact) => (
                <div
                  key={fact.label}
                  className="flex flex-col gap-0.5 py-3 first:pt-0 last:pb-0 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4"
                >
                  <dt className="shrink-0 font-mono text-xs text-faint">{fact.label}</dt>
                  <dd className="text-sm text-foreground sm:text-right">
                    {"href" in fact && fact.href ? (
                      <a
                        href={fact.href}
                        className="transition-colors hover:text-accent"
                      >
                        {fact.value}
                      </a>
                    ) : (
                      fact.value
                    )}
                  </dd>
                </div>
              ))}
            </dl>
          </aside>
        </div>
      </div>
    </section>
  );
}
