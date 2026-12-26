import { skillGroups } from "@/content/site";
import { containerClass } from "@/lib/ui";
import { SectionHeading } from "./section-heading";

export function Skills() {
  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="scroll-mt-20 border-b border-line py-20 sm:py-24"
    >
      <div className={containerClass}>
        <SectionHeading
          index="02"
          eyebrow="Skills"
          title="Tools and technologies I work with."
          id="skills-heading"
          description="Grouped by layer — taken directly from my resume and project builds."
        />

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((group, idx) => {
            const isFullRow = idx === skillGroups.length - 1 && skillGroups.length % 3 === 1;
            return (
              <div
                key={group.title}
                className={`rounded-xl border border-line bg-surface p-6 transition-colors hover:border-line/60 hover:bg-surface-2/60 ${
                  isFullRow
                    ? "flex flex-col gap-4 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between lg:col-span-3"
                    : "flex flex-col"
                }`}
              >
                <h3 className="shrink-0 font-mono text-xs font-medium tracking-[0.14em] text-accent uppercase">
                  {group.title}
                </h3>
                <ul
                  className={`flex flex-wrap gap-2 ${isFullRow ? "sm:justify-end" : "mt-4"}`}
                  aria-label={group.title}
                >
                  {group.items.map((skill) => (
                    <li
                      key={skill}
                      className="rounded-md border border-line bg-background px-2.5 py-1 font-mono text-xs text-foreground"
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
