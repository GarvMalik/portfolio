import { CopyEmail } from "./CopyEmail"
import { SOCIAL_LINKS } from "@/data/projects"

export function SiteFooter() {
  return (
    <footer
      id="contact"
      className="border-t mt-24 md:mt-36"
      style={{ borderColor: "var(--border)" }}
      aria-label="Contact"
    >
      <div className="site-frame py-20 md:py-32 space-y-16">
        <div className="max-w-4xl space-y-6">
          <h2 className="font-display text-4xl sm:text-6xl lg:text-[4.4rem] leading-[0.98] tracking-[-0.03em]">
            Let&apos;s build something{" "}
            <span className="italic">worth using.</span>
          </h2>
          <p
            className="text-base sm:text-lg leading-relaxed max-w-2xl"
            style={{ color: "var(--ink-secondary)" }}
          >
            Open to UX/UI and product design internships in Finland and across
            Europe. Reach out if you are hiring, want a walkthrough of any
            prototype here, or want to talk shop about interface craft.
          </p>
          <div className="pt-3">
            <CopyEmail />
          </div>
        </div>

        <div
          className="pt-8 border-t flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-sm"
          style={{ borderColor: "var(--border)", color: "var(--ink-muted)" }}
        >
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <a
              href="/garv-malik-cv.pdf"
              download
              className="text-link font-medium"
              style={{ color: "var(--ink)" }}
            >
              Download CV (PDF)
            </a>
            {SOCIAL_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[var(--ink)] transition-colors"
              >
                {link.label} ↗
              </a>
            ))}
          </div>

          <span className="font-tabular text-xs">
            Garv Malik · Tampere 61.5° N
          </span>
        </div>
      </div>
    </footer>
  )
}
