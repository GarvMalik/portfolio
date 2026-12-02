import type { Metadata } from "next"
import { TransitionLink } from "@/components/TransitionLink"

export const metadata: Metadata = {
  title: "Page not found",
  robots: {
    index: false,
    follow: false,
  },
}

export default function NotFound() {
  return (
    <section className="py-28 md:py-36">
      <div className="site-frame max-w-2xl space-y-5">
        <p className="font-tabular text-sm" style={{ color: "var(--ink-muted)" }}>
          404
        </p>
        <h1 className="font-display text-4xl sm:text-5xl font-normal tracking-[-0.028em] leading-[1.06]">
          Nothing lives at this address.
        </h1>
        <p
          className="text-base sm:text-lg leading-relaxed max-w-lg"
          style={{ color: "var(--ink-secondary)" }}
        >
          The URL may have a typo or moved during the redesign. All eight
          projects sit right on the front page.
        </p>
        <div className="pt-3">
          <TransitionLink
            href="/"
            className="text-link text-sm font-medium"
            style={{ color: "var(--ink)" }}
          >
            ← Back to all work
          </TransitionLink>
        </div>
      </div>
    </section>
  )
}
