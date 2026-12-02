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
      <div className="site-frame py-20 md:py-28 space-y-16">
        <div className="max-w-3xl space-y-6">
          <h2 className="font-display text-3xl sm:text-5xl leading-[1.08] tracking-[-0.025em]">
            Open to UX/UI and product design internships in{" "}
            <span className="italic">Finland and across Europe.</span>
          </h2>
          <p
            className="text-base sm:text-[17px] leading-relaxed max-w-xl"
            style={{ color: "var(--ink-secondary)" }}
          >
            Reach out if you are hiring for a design or product team, want a
            walkthrough of any prototype here, or just want to talk about
            interface craft.
          </p>
          <div className="pt-2">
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
              className="text-link"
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

          <span>Garv Malik · Tampere, Finland</span>
        </div>
      </div>
    </footer>
  )
}
