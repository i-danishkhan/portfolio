import { isHttpUrl, site } from "@/content/site";
import { containerClass } from "@/lib/ui";
import { ContactForm } from "./contact-form";
import { CopyEmailButton } from "./copy-email-button";
import {
  ArrowUpRightIcon,
  DownloadIcon,
  GitHubIcon,
  LinkedInIcon,
  MailIcon,
} from "./icons";
import { SectionHeading } from "./section-heading";

export function Contact() {
  const hasGitHub = isHttpUrl(site.github);
  const hasLinkedIn = isHttpUrl(site.linkedin);

  return (
    <footer
      id="contact"
      aria-labelledby="contact-heading"
      className="scroll-mt-20 pt-20 pb-10 sm:pt-24"
    >
      <div className={containerClass}>
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-5">
            <SectionHeading
              index="05"
              eyebrow="Contact"
              title="Let's talk."
              id="contact-heading"
              description="Reach out by email or send a message using the form. Based in Karachi, Pakistan (PKT / UTC+5)."
            />

            <div className="space-y-4">
              <a
                href={`mailto:${site.email}`}
                className="inline-flex items-center gap-2 font-mono text-sm break-all text-foreground transition-colors hover:text-accent"
              >
                <MailIcon className="h-4 w-4 shrink-0 text-accent" />
                <span>{site.email}</span>
              </a>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <CopyEmailButton email={site.email} />
                <a
                  href={site.resumePath}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border border-line bg-background px-4 py-2.5 text-sm text-muted transition-colors hover:border-line/70 hover:text-foreground"
                >
                  <DownloadIcon className="h-4 w-4" />
                  <span>Resume PDF</span>
                </a>
              </div>

              <div className="border-t border-line pt-6">
                <p className="font-mono text-[11px] tracking-[0.14em] text-faint uppercase">
                  Social &amp; direct
                </p>
                <ul className="mt-3 flex flex-wrap items-center gap-3">
                  <li>
                    {hasGitHub ? (
                      <a
                        href={site.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-lg border border-line bg-surface px-3.5 py-2 text-xs font-medium text-foreground transition-colors hover:border-accent/60 hover:text-accent"
                      >
                        <GitHubIcon className="h-4 w-4" />
                        <span>GitHub</span>
                        <ArrowUpRightIcon className="h-3.5 w-3.5 text-faint" />
                      </a>
                    ) : (
                      <span className="font-mono text-xs text-faint">
                        GitHub: TODO
                      </span>
                    )}
                  </li>
                  <li>
                    {hasLinkedIn ? (
                      <a
                        href={site.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-lg border border-line bg-surface px-3.5 py-2 text-xs font-medium text-foreground transition-colors hover:border-accent/60 hover:text-accent"
                      >
                        <LinkedInIcon className="h-4 w-4" />
                        <span>LinkedIn</span>
                        <ArrowUpRightIcon className="h-3.5 w-3.5 text-faint" />
                      </a>
                    ) : (
                      <span className="font-mono text-xs text-faint">
                        LinkedIn: TODO
                      </span>
                    )}
                  </li>
                  <li>
                    <a
                      href={`tel:${site.phoneTel}`}
                      className="inline-flex items-center rounded-lg border border-line bg-surface px-3.5 py-2 font-mono text-xs text-muted transition-colors hover:border-accent/60 hover:text-foreground"
                    >
                      {site.phoneDisplay}
                    </a>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <ContactForm />
          </div>
        </div>

        <div className="mt-16 flex flex-col items-start justify-between gap-4 border-t border-line pt-6 text-xs text-faint sm:flex-row sm:items-center">
          <p>
            © 2026 {site.name}. Built with Next.js App Router &amp; TypeScript.
          </p>
          <a
            href="#top"
            className="font-mono text-xs text-muted transition-colors hover:text-accent"
          >
            Back to top ↑
          </a>
        </div>
      </div>
    </footer>
  );
}
