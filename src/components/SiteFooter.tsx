import { CopyEmail } from "./CopyEmail"
import { FooterMatrixShell } from "./FooterMatrixShell"
import { SOCIAL_LINKS } from "@/data/projects"

export function SiteFooter() {
  return (
    <FooterMatrixShell>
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

          <span
            className="font-tabular text-xs self-start sm:self-auto px-2.5 py-1 rounded-full backdrop-blur-[2px]"
            style={{
              backgroundColor:
                "color-mix(in srgb, var(--bg) 82%, transparent)",
              color: "var(--ink-secondary)",
            }}
          >
            Garv Malik · Tampere 61.5° N
          </span>
        </div>
      </div>
    </FooterMatrixShell>
  )
}
