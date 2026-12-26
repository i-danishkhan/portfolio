"use client";

import { useEffect, useRef, useState } from "react";
import { isHttpUrl, projects, type Project } from "@/content/site";
import { containerClass } from "@/lib/ui";
import { ArrowUpRightIcon, CloseIcon, GitHubIcon } from "./icons";
import { SectionHeading } from "./section-heading";

export function Projects() {
  const [selected, setSelected] = useState<Project | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const openerRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (selected) {
      if (!dialog.open) dialog.showModal();
    } else if (dialog.open) {
      dialog.close();
    }
  }, [selected]);

  function openCaseStudy(project: Project, trigger: HTMLButtonElement) {
    openerRef.current = trigger;
    setSelected(project);
  }

  function closeCaseStudy() {
    setSelected(null);
    openerRef.current?.focus();
  }

  function handleBackdropClick(event: React.MouseEvent<HTMLDialogElement>) {
    if (event.target === dialogRef.current) {
      closeCaseStudy();
    }
  }

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="scroll-mt-20 border-b border-line py-20 sm:py-24"
    >
      <div className={containerClass}>
        <SectionHeading
          index="03"
          eyebrow="Projects"
          title="Selected builds."
          id="projects-heading"
          description="Full-stack applications from my resume. Open any card for the full architecture notes and highlights."
        />

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {projects.map((project, index) => {
            const hasLive = isHttpUrl(project.liveUrl);
            const hasRepo = isHttpUrl(project.repoUrl);

            return (
              <article
                key={project.slug}
                className="group flex flex-col justify-between rounded-xl border border-line bg-surface p-6 transition-colors hover:border-accent/50"
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <span className="font-mono text-xs text-accent">
                      0{index + 1}
                    </span>
                    <button
                      type="button"
                      onClick={(event) => openCaseStudy(project, event.currentTarget)}
                      aria-haspopup="dialog"
                      className="rounded-md px-2 py-1 font-mono text-[11px] text-muted transition-colors hover:bg-surface-2 hover:text-foreground"
                    >
                      Details →
                    </button>
                  </div>

                  <h3 className="mt-3 font-serif text-3xl leading-tight font-normal text-foreground">
                    {project.name}
                  </h3>
                  <p className="mt-1 text-sm text-accent">{project.summary}</p>

                  <p className="mt-4 text-sm leading-relaxed text-muted">
                    {project.problem}
                  </p>

                  <div className="mt-5 border-t border-line pt-4">
                    <p className="font-mono text-[10px] tracking-[0.14em] text-faint uppercase">
                      Architecture
                    </p>
                    <p className="mt-1.5 text-xs leading-relaxed text-muted">
                      {project.architecture}
                    </p>
                  </div>

                  <div className="mt-4">
                    <p className="font-mono text-[10px] tracking-[0.14em] text-faint uppercase">
                      Outcome
                    </p>
                    {project.outcome ? (
                      <p className="mt-1 text-xs font-medium text-foreground">
                        {project.outcome}
                      </p>
                    ) : (
                      <p className="mt-1 font-mono text-[11px] text-faint">
                        TODO — add measurable metric
                      </p>
                    )}
                  </div>

                  <ul
                    className="mt-5 flex flex-wrap gap-1.5"
                    aria-label={`${project.name} technologies`}
                  >
                    {project.stack.map((tech) => (
                      <li
                        key={tech}
                        className="rounded border border-line bg-background px-2 py-0.5 font-mono text-[11px] text-muted"
                      >
                        {tech}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-4">
                  <div className="flex flex-wrap items-center gap-3">
                    {hasLive ? (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-medium text-foreground transition-colors hover:text-accent"
                      >
                        <span>Live Demo</span>
                        <ArrowUpRightIcon className="h-3.5 w-3.5" />
                      </a>
                    ) : (
                      <span className="font-mono text-[11px] text-faint">
                        Demo: TODO
                      </span>
                    )}

                    {hasRepo ? (
                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs text-muted transition-colors hover:text-foreground"
                      >
                        <GitHubIcon className="h-3.5 w-3.5" />
                        <span>GitHub</span>
                      </a>
                    ) : (
                      <span className="font-mono text-[11px] text-faint">
                        Repo: TODO
                      </span>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={(event) => openCaseStudy(project, event.currentTarget)}
                    aria-haspopup="dialog"
                    className="rounded-md border border-line bg-background px-2.5 py-1 text-xs font-medium text-foreground transition-colors hover:border-accent/60 hover:text-accent"
                  >
                    Case Study
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      <dialog
        ref={dialogRef}
        aria-labelledby="case-study-title"
        className="case-study"
        onClose={() => {
          setSelected(null);
          openerRef.current?.focus();
        }}
        onClick={handleBackdropClick}
      >
        {selected ? (
          <div className="p-6 sm:p-8">
            <div className="flex items-start justify-between gap-4 border-b border-line pb-5">
              <div>
                <p className="font-mono text-[11px] tracking-[0.14em] text-accent uppercase">
                  Case Study
                </p>
                <h3
                  id="case-study-title"
                  className="mt-1.5 font-serif text-4xl leading-tight font-normal text-foreground"
                >
                  {selected.name}
                </h3>
                <p className="mt-1 text-sm text-muted">{selected.summary}</p>
              </div>
              <button
                type="button"
                onClick={closeCaseStudy}
                aria-label="Close case study"
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-line bg-background text-muted transition-colors hover:text-foreground"
              >
                <CloseIcon />
              </button>
            </div>

            <div className="mt-6 space-y-6">
              <div>
                <h4 className="font-mono text-[11px] tracking-[0.14em] text-faint uppercase">
                  Problem
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-foreground">
                  {selected.problem}
                </p>
              </div>

              <div>
                <h4 className="font-mono text-[11px] tracking-[0.14em] text-faint uppercase">
                  Architecture
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {selected.architecture}
                </p>
              </div>

              <div>
                <h4 className="font-mono text-[11px] tracking-[0.14em] text-faint uppercase">
                  Key Highlights
                </h4>
                <ul className="mt-2 space-y-2 text-sm leading-relaxed text-muted">
                  {selected.highlights.map((bullet) => (
                    <li key={bullet} className="flex gap-2.5">
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                      />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="font-mono text-[11px] tracking-[0.14em] text-faint uppercase">
                  Measurable Outcome
                </h4>
                {selected.outcome ? (
                  <p className="mt-2 text-sm font-medium text-foreground">
                    {selected.outcome}
                  </p>
                ) : (
                  <p className="mt-2 rounded-md border border-dashed border-line bg-background px-3 py-2 font-mono text-xs text-faint">
                    TODO — add a verified metric (users, latency, conversion, or adoption).
                  </p>
                )}
              </div>

              <div>
                <h4 className="font-mono text-[11px] tracking-[0.14em] text-faint uppercase">
                  Stack
                </h4>
                <ul className="mt-2 flex flex-wrap gap-2">
                  {selected.stack.map((tech) => (
                    <li
                      key={tech}
                      className="rounded-md border border-line bg-background px-2.5 py-1 font-mono text-xs text-foreground"
                    >
                      {tech}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-5">
              <div className="flex flex-wrap items-center gap-3">
                {isHttpUrl(selected.liveUrl) ? (
                  <a
                    href={selected.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg bg-accent px-4 py-2 text-sm font-medium text-ink transition-opacity hover:opacity-95"
                  >
                    <span>Open Live Demo</span>
                    <ArrowUpRightIcon className="h-4 w-4" />
                  </a>
                ) : (
                  <span className="font-mono text-xs text-faint">Demo URL: TODO</span>
                )}
                {isHttpUrl(selected.repoUrl) ? (
                  <a
                    href={selected.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg border border-line bg-background px-4 py-2 text-sm text-foreground transition-colors hover:border-accent/60"
                  >
                    <GitHubIcon className="h-4 w-4" />
                    <span>View Repository</span>
                  </a>
                ) : (
                  <span className="font-mono text-xs text-faint">
                    GitHub Repo: TODO
                  </span>
                )}
              </div>

              <button
                type="button"
                onClick={closeCaseStudy}
                className="text-sm text-muted transition-colors hover:text-foreground"
              >
                Close
              </button>
            </div>
          </div>
        ) : null}
      </dialog>
    </section>
  );
}
