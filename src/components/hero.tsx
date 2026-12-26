import { site } from "@/content/site";
import { containerClass } from "@/lib/ui";
import { ArrowUpRightIcon, DownloadIcon } from "./icons";

const highlights = [
  { label: "Education", value: "B.E. Software Engineering · NED" },
  { label: "CGPA", value: "3.88 / 4.00" },
  { label: "Location", value: `${site.location} · ${site.timezone}` },
] as const;

export function Hero() {
  return (
    <section
      aria-labelledby="hero-heading"
      className="hero-wash relative border-b border-line"
    >
      <div className={`${containerClass} py-20 sm:py-28 lg:py-32`}>
        <div className="max-w-4xl">
          <p className="font-mono text-xs tracking-[0.16em] text-muted uppercase">
            <span className="text-accent">{site.role}</span>
            <span className="mx-2.5 text-line" aria-hidden="true">
              /
            </span>
            <span>{site.location}</span>
          </p>

          <h1
            id="hero-heading"
            className="mt-6 font-serif text-5xl leading-[1.03] font-normal tracking-[-0.02em] text-foreground sm:text-6xl lg:text-[4.5rem]"
          >
            Building full-stack web apps, from clean interfaces to{" "}
            <em className="text-accent italic">real-time</em> APIs.
          </h1>

          <p className="mt-7 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
            I&apos;m {site.name} — I build scalable, user-centric products with{" "}
            <span className="text-foreground">React.js</span>,{" "}
            <span className="text-foreground">TypeScript</span>,{" "}
            <span className="text-foreground">Node.js</span>, and{" "}
            <span className="text-foreground">FastAPI</span>, backed by PostgreSQL,
            MongoDB, WebSockets, and practical AI integrations.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-3">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-lg bg-accent px-5 py-3 text-sm font-medium text-ink transition-transform duration-150 hover:opacity-95 active:scale-[0.98]"
            >
              <span>View Projects</span>
              <ArrowUpRightIcon className="h-4 w-4" />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-lg border border-line bg-surface px-5 py-3 text-sm font-medium text-foreground transition-colors hover:border-accent/60 hover:text-accent"
            >
              <span>Contact</span>
            </a>
            <a
              href={site.resumePath}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg px-4 py-3 font-mono text-xs text-muted transition-colors hover:text-foreground"
            >
              <DownloadIcon className="h-4 w-4" />
              <span>Resume PDF</span>
            </a>
          </div>
        </div>

        <dl className="mt-16 grid grid-cols-1 gap-6 border-t border-line pt-8 sm:grid-cols-3 sm:gap-8">
          {highlights.map((item) => (
            <div key={item.label} className="flex flex-col gap-1">
              <dt className="font-mono text-[11px] tracking-[0.14em] text-faint uppercase">
                {item.label}
              </dt>
              <dd className="text-sm font-medium text-foreground">{item.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
