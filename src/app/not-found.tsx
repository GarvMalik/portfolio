import { TransitionLink } from "@/components/TransitionLink"

export default function NotFound() {
  return (
    <section className="py-28 md:py-36">
      <div className="editorial-container max-w-2xl space-y-6">
        <p
          className="font-mono-meta text-xs uppercase tracking-[0.09em]"
          style={{ color: "var(--accent)" }}
        >
          404 · Page not found
        </p>
        <h1 className="text-3xl sm:text-5xl font-medium tracking-[-0.03em] leading-[1.08]">
          Nothing lives at this address.
        </h1>
        <p
          className="text-base sm:text-lg leading-relaxed"
          style={{ color: "var(--ink-secondary)" }}
        >
          The link may have moved during the redesign, or the URL might have a
          typo. All eight case studies are right on the homepage.
        </p>
        <div className="pt-2">
          <TransitionLink
            href="/"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-medium transition-opacity hover:opacity-90"
            style={{
              backgroundColor: "var(--ink)",
              color: "var(--bg)",
            }}
          >
            <span>← Return to portfolio</span>
          </TransitionLink>
        </div>
      </div>
    </section>
  )
}
