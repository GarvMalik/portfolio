import { CopyEmail } from "./CopyEmail"
import { SOCIAL_LINKS } from "@/data/projects"

export function SiteFooter() {
  return (
    <footer
      id="contact"
      className="border-t mt-24 md:mt-32"
      style={{
        borderColor: "var(--border)",
        backgroundColor: "var(--bg-subtle)",
      }}
      aria-label="Contact and colophon"
    >
      <div className="editorial-container py-16 md:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-start">
          {/* Left invitation */}
          <div className="lg:col-span-7 space-y-6">
            <p
              className="font-mono-meta text-xs uppercase tracking-[0.09em]"
              style={{ color: "var(--accent)" }}
            >
              Contact · Open to Internships & Junior Roles
            </p>
            <h2 className="text-3xl sm:text-4xl md:text-[2.65rem] font-medium leading-[1.12] tracking-[-0.028em] max-w-xl">
              Looking for a UX/UI or product design intern in{" "}
              <span className="font-serif-editorial italic font-normal">
                Finland or across Europe?
              </span>
            </h2>
            <p
              className="text-base sm:text-[17px] leading-relaxed max-w-lg"
              style={{ color: "var(--ink-secondary)" }}
            >
              If you are hiring for a design team, want a walkthrough of any
              project here, or just want to talk shop about conversational UI
              and research, drop me a note.
            </p>
            <div className="pt-1">
              <CopyEmail />
            </div>
          </div>

          {/* Right links & documents */}
          <div className="lg:col-span-5 lg:pl-12 grid grid-cols-2 gap-8 pt-2 lg:pt-8">
            <div className="space-y-3">
              <p
                className="font-mono-meta text-[11px] uppercase tracking-[0.1em]"
                style={{ color: "var(--ink-muted)" }}
              >
                Elsewhere
              </p>
              <ul className="space-y-2.5 text-[15px]">
                {SOCIAL_LINKS.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="editorial-link"
                      style={{ color: "var(--ink)" }}
                    >
                      <span>{link.label}</span>
                      <span className="arrow-shift text-xs" aria-hidden="true">
                        ↗
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-3">
              <p
                className="font-mono-meta text-[11px] uppercase tracking-[0.1em]"
                style={{ color: "var(--ink-muted)" }}
              >
                Documents
              </p>
              <ul className="space-y-2.5 text-[15px]">
                <li>
                  <a
                    href="/garv-malik-cv.pdf"
                    download
                    className="editorial-link"
                    style={{ color: "var(--ink)" }}
                  >
                    <span>Curriculum Vitae (PDF)</span>
                    <span className="text-xs" aria-hidden="true">
                      ↓
                    </span>
                  </a>
                </li>
                <li>
                  <a
                    href="/garv-malik-thesis-eeg-adhd.pdf"
                    download
                    className="editorial-link"
                    style={{ color: "var(--ink)" }}
                  >
                    <span>B.Tech Thesis (PDF)</span>
                    <span className="text-xs" aria-hidden="true">
                      ↓
                    </span>
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom colophon */}
        <div
          className="mt-16 pt-8 border-t flex flex-col sm:flex-row sm:items-center justify-between gap-3 font-mono-meta text-xs"
          style={{
            borderColor: "var(--border)",
            color: "var(--ink-muted)",
          }}
        >
          <span>© 2026 Garv Malik · Tampere, Finland</span>
          <span>Designed &amp; built with Next.js · Typeset in Instrument Sans &amp; Newsreader</span>
        </div>
      </div>
    </footer>
  )
}
