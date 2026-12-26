"use client";

import { useEffect, useRef, useState } from "react";
import { isHttpUrl, nav, site } from "@/content/site";
import { containerClass } from "@/lib/ui";
import {
  ArrowUpRightIcon,
  CloseIcon,
  DownloadIcon,
  GitHubIcon,
  LinkedInIcon,
  MenuIcon,
} from "./icons";
import { ThemeToggle } from "./theme-toggle";

export function SiteHeader() {
  const [activeId, setActiveId] = useState<string>("");
  const [drawerOpen, setDrawerOpen] = useState(false);
  const drawerRef = useRef<HTMLDialogElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  const hasGitHub = isHttpUrl(site.github);
  const hasLinkedIn = isHttpUrl(site.linkedin);

  useEffect(() => {
    const sections = nav
      .map((item) => document.getElementById(item.id))
      .filter((el): el is HTMLElement => el !== null);

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: "-35% 0px -55% 0px", threshold: [0.1, 0.4, 0.7] },
    );

    for (const section of sections) observer.observe(section);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const dialog = drawerRef.current;
    if (!dialog) return;

    if (drawerOpen) {
      if (!dialog.open) dialog.showModal();
    } else if (dialog.open) {
      dialog.close();
    }
  }, [drawerOpen]);

  function openDrawer() {
    setDrawerOpen(true);
  }

  function closeDrawer() {
    setDrawerOpen(false);
    triggerRef.current?.focus();
  }

  function handleDialogBackdropClick(event: React.MouseEvent<HTMLDialogElement>) {
    if (event.target === drawerRef.current) {
      closeDrawer();
    }
  }

  return (
    <header className="sticky top-0 z-40 border-b border-line/80 bg-background/85 backdrop-blur-md">
      <div className={`${containerClass} flex h-16 items-center justify-between gap-4`}>
        <a
          href="#top"
          className="group flex items-center gap-3 rounded-md text-foreground transition-colors hover:text-accent"
          aria-label={`${site.name} — Back to top`}
        >
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-line bg-surface font-mono text-xs font-medium tracking-wider text-accent transition-colors group-hover:border-accent/60">
            {site.monogram}
          </span>
          <span className="hidden text-sm font-medium tracking-tight sm:inline">
            {site.name}
          </span>
          <span className="text-sm font-medium tracking-tight sm:hidden">
            Danish Khan
          </span>
        </a>

        <nav aria-label="Primary" className="hidden items-center gap-1 md:flex">
          {nav.map((item) => {
            const isActive = activeId === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                aria-current={isActive ? "true" : undefined}
                className={`rounded-md px-3 py-1.5 text-sm transition-colors ${
                  isActive
                    ? "bg-surface text-foreground"
                    : "text-muted hover:bg-surface/60 hover:text-foreground"
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <div className="hidden items-center gap-1 md:flex">
            {hasGitHub ? (
              <a
                href={site.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile (opens in new tab)"
                className="inline-flex h-9 w-9 items-center justify-center rounded-md text-muted transition-colors hover:bg-surface hover:text-foreground"
              >
                <GitHubIcon />
              </a>
            ) : null}
            {hasLinkedIn ? (
              <a
                href={site.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile (opens in new tab)"
                className="inline-flex h-9 w-9 items-center justify-center rounded-md text-muted transition-colors hover:bg-surface hover:text-foreground"
              >
                <LinkedInIcon />
              </a>
            ) : null}
            <a
              href={site.resumePath}
              target="_blank"
              rel="noopener noreferrer"
              className="ml-1 inline-flex items-center gap-1.5 rounded-md border border-line bg-surface px-3 py-1.5 font-mono text-xs text-foreground transition-colors hover:border-accent/60 hover:text-accent"
            >
              <span>Resume</span>
              <ArrowUpRightIcon className="h-3.5 w-3.5" />
            </a>
          </div>

          <ThemeToggle />

          <button
            ref={triggerRef}
            type="button"
            onClick={openDrawer}
            aria-expanded={drawerOpen}
            aria-controls="mobile-nav-drawer"
            aria-label="Open navigation menu"
            className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-line bg-surface text-foreground transition-colors hover:border-accent/60 md:hidden"
          >
            <MenuIcon />
          </button>
        </div>
      </div>

      <dialog
        ref={drawerRef}
        id="mobile-nav-drawer"
        aria-label="Mobile navigation"
        className="drawer"
        onClose={() => {
          setDrawerOpen(false);
          triggerRef.current?.focus();
        }}
        onClick={handleDialogBackdropClick}
      >
        <div className="flex h-full flex-col justify-between p-6">
          <div>
            <div className="flex items-center justify-between border-b border-line pb-5">
              <div className="flex items-center gap-2.5">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-line bg-surface font-mono text-xs font-medium text-accent">
                  {site.monogram}
                </span>
                <span className="text-sm font-medium text-foreground">{site.name}</span>
              </div>
              <button
                type="button"
                onClick={closeDrawer}
                aria-label="Close navigation menu"
                className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-line bg-surface text-muted transition-colors hover:text-foreground"
              >
                <CloseIcon />
              </button>
            </div>

            <nav aria-label="Mobile" className="mt-6 flex flex-col gap-1">
              {nav.map((item, idx) => (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={closeDrawer}
                  className="flex items-center justify-between rounded-lg px-3 py-3 text-base text-foreground transition-colors hover:bg-surface"
                >
                  <span>{item.label}</span>
                  <span className="font-mono text-xs text-faint">0{idx + 1}</span>
                </a>
              ))}
            </nav>

            <div className="mt-6 border-t border-line pt-6">
              <a
                href={site.resumePath}
                target="_blank"
                rel="noopener noreferrer"
                onClick={closeDrawer}
                className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-accent px-4 py-2.5 text-sm font-medium text-ink transition-transform active:scale-[0.98]"
              >
                <DownloadIcon />
                <span>View Resume PDF</span>
              </a>
            </div>
          </div>

          <div className="border-t border-line pt-5">
            <p className="font-mono text-[11px] tracking-[0.14em] text-faint uppercase">
              Connect
            </p>
            <div className="mt-3 flex flex-col gap-2">
              {hasGitHub ? (
                <a
                  href={site.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2.5 rounded-md px-2 py-1.5 text-sm text-muted transition-colors hover:bg-surface hover:text-foreground"
                >
                  <GitHubIcon className="h-4 w-4" />
                  <span>GitHub</span>
                </a>
              ) : null}
              {hasLinkedIn ? (
                <a
                  href={site.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2.5 rounded-md px-2 py-1.5 text-sm text-muted transition-colors hover:bg-surface hover:text-foreground"
                >
                  <LinkedInIcon className="h-4 w-4" />
                  <span>LinkedIn</span>
                </a>
              ) : null}
              <a
                href={`mailto:${site.email}`}
                className="truncate px-2 py-1.5 font-mono text-xs text-muted transition-colors hover:text-accent"
              >
                {site.email}
              </a>
            </div>
          </div>
        </div>
      </dialog>
    </header>
  );
}
