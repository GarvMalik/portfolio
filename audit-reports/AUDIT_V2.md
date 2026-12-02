# Audit Report — V2 (Verification, Regression Check & Award-Caliber Design/Motion Audit)

---

## A. Audit Metadata

| Field | Value |
|---|---|
| **Audit Version** | V2 (Post-V1 Remediation Verification + Creative Direction & Motion Craft Audit) |
| **Date** | 2026-12-02 |
| **Repository** | `my-portfolio` (`origin: https://github.com/GarvMalik/portfolio.git`) |
| **Branch** | `main` (`main...origin/main`) |
| **Commit Hash** | `c985bef` (delta from V1 baseline `708514e`: 68 files changed, +4,769 / -1,703 lines) |
| **Working Tree State** | Clean prior to report creation (`audit-reports/AUDIT_V1.md` preserved untouched) |
| **Application Version** | `0.1.0` (`package.json`), Next.js `16.4.6` (Turbopack), React `19.2.4`, Tailwind CSS `^4`, Vitest `4.1.12`, Playwright `1.65.2`, `@axe-core/playwright` `4.14.1` |
| **Audit Environment** | macOS (Darwin), Node.js `v25.8.1`, npm `11.11.0`, Playwright Chromium Headless Shell |
| **Tools Used** | Full git diff inspection (`708514e..HEAD`), source review of all modified/new modules, `npm run lint`, `npm run typecheck`, `npm test`, `npm run build`, `npm run test:e2e`, `npm audit`, live `curl -sI` Next.js Image API probing, native Node v25 solar schedule edge-date verification, independent headless Playwright audit capturing 11 full-tour Retina screenshots (`1440×900` Light/Dark & `375×812` Mobile), and web research on 2025–2026 Awwwards / design-engineer motion craft |
| **Testing Limitations** | 1. Built-in AUIT `webview_browser` remained unavailable; all live browser verification and Retina screenshots were executed via headless Playwright Chromium against local `next start` (`http://127.0.0.1:3099`).<br>2. Live production host (`garvmalik.lol`) was not probed or modified.<br>3. Screen-reader speech synthesis (VoiceOver/NVDA) was not manually recorded; accessibility checks combine automated `axe-core` WCAG 2.2 AA sweeps with manual DOM, focus-order, and ARIA inspection. |

---

## B. Overall Assessment

**Overall Status: `Conditionally acceptable` (Engineering baseline) / `Not ready` (Release & Portfolio Design Bar)**

### Engineering & Remediation Verdict
Commit `c985bef` delivered a **major engineering leap**: **20 of 23 V1 findings are cleanly resolved**, production `npm audit --omit=dev` is down to **0 vulnerabilities**, `public/` dropped from **~170 MB to 11 MB**, `npm run lint`, `npm run typecheck`, `npm test` (5/5), `npm run build` (22/22 static routes), and `npm run test:e2e` (16/16 including full `axe-core` WCAG 2.2 AA sweeps in light and dark modes) all pass today.

However, independent live verification caught **two genuine P1 defects and one still-unresolved P2 bug** that Claude's own E2E suite missed:
1. **Lightbox regression (`PORT-V2-001`, P1):** Converting `LightboxTrigger` to `next/image` with `w-auto h-auto` and `quality={85}` caused **Retina displays (`2× DPR`) to render "enlarged" lightbox images at half size (`~426×300` CSS px — smaller than the inline screenshot!)**, while `/_next/image?...&q=85` returns **`400 Bad Request`** in Next.js 16.4.6 because `images.qualities` is unset in `next.config.ts`.
2. **Winter-solstice E2E time-bomb (`PORT-V2-002`, P1):** `tests/e2e/audit.spec.ts` asserts `valueTextDay` contains `"Daylight"`, which will **fail CI every year from ~Dec 6 through Jan 6** when Tampere's peak solar elevation stays below `6°` (`"Golden hour"`).
3. **`ChapterRail` anchor-click bug still unresolved (`PORT-UX-004`, P2):** Clicking `"The QR handoff pivot"` in `ChapterRail` scrolls `#handoff` to `top = 200px` (`scroll-padding-top: 88px` + `scroll-mt-28: 112px`), which misses `ChapterRail.tsx`'s `<= 148px` threshold and leaves the *previous* chapter (`"Why fake empathy fails"`) highlighted!

### Chief Design Officer & Motion Craft Verdict
From a visual, brand, and interaction-craft standpoint, the owner's critique is **completely accurate**: the site is now clean, honest, accessible, and fast—**and visually forgettable**. Right now it reads as a textbook "clean AI editorial template" (Newsreader serif + italic middle phrase + Geist body + flat chalk/obsidian background + dark rounded rectangles + static hard route cuts).

For a designer-engineer applying to top European product teams (Linear, Wolt, Figma, Oura, Supercell, Wise, Stripe), **the portfolio itself is the strongest live proof of craft**. Currently:
- There is **almost zero motion choreography** (hard cuts on route changes, abrupt filter switches, hard image swaps on `ValoStage`/`KajoStage`/`InteractiveCompare`, flat theme toggle, static research charts).
- Garv's single most memorable personal angle—**a designer-engineer in Tampere (`61.5° N`) building solar, aurora, and Nordic weather tools**—is shrunk into a tiny `10px`-tall horizontal bar floating in empty hero whitespace.
- In dark mode (`08-home-dark-hero.png`), dark showcase cards (`#070B14`) melt into `#0B0C0F` with zero rim light, depth separation, or hover spotlight.
- The About section (`05-home-light-about-footer.png`) leaves a large awkward empty void on the bottom-left beside the longer right-hand timeline.

Fixing the remaining engineering bugs + implementing the **Award-Caliber Motion & Signature Craft Elevation Plan** (Section D `PORT-DES-001`–`PORT-DES-005` and Section J) will keep 100% of the current clarity, speed, and WCAG 2.2 AA rigor while giving the portfolio unmistakable personality and peak fluidity.

---

## C. Executive Findings Summary

| Priority | Count | Category |
|---|---:|---|
| **P0** | 0 | Critical |
| **P1** | 4 | High (2 Engineering/QA + 2 Core Design/Motion) |
| **P2** | 6 | Medium (3 Engineering/A11y/Polish + 3 Design/UX/Motion) |
| **P3** | 1 | Low (DX / Repo Hygiene) |
| **Total Active V2 Findings** | **11** | *(20 of 23 V1 findings resolved; 1 unresolved + 2 partial carried forward)* |

### Top Blockers & High-Impact Priorities
1. **`PORT-V2-001` (P1 — Regression):** Lightbox renders images at **half size** on Retina (`~426×300` CSS px, smaller than the source card!) and requests unconfigured `quality={85}` (`400 Bad Request` on `/_next/image`).
2. **`PORT-V2-002` (P1 — Time-Bomb Test):** `audit.spec.ts` line 61 hardcodes `"Daylight"` assertion that fails every Dec 6–Jan 6 at Tampere (`61.5° N`).
3. **`PORT-UX-004` (P2 — Still Unresolved):** `ChapterRail` highlights the wrong (previous) chapter on anchor click (`200px` landing offset > `148px` threshold).
4. **`PORT-DES-001` (P1 — Motion Craft):** Zero fluid choreography across route transitions, filter re-layouts, segmented-control tabs (`layoutId`), and modal/image swaps.
5. **`PORT-DES-002` (P1 — Visual Identity):** Hero feels like a generic AI editorial template; `TampereHorizon` should be elevated into a signature interactive **Braun/Swiss Solar Arc Instrument** with live Tampere clock, solar altitude readout, subtle ambient sky glow, and radial theme transition.

---

## D. Detailed Findings

### Part 1 — Engineering, Regressions & Carry-Over Defects

---

### `PORT-V2-001`

- **Title:** Lightbox regression: `<Image w-auto h-auto>` renders "enlarged" images at half size on Retina displays and passes unconfigured `quality={85}` (HTTP 400 in Next.js 16)
- **Priority:** P1
- **Confidence:** High
- **Category:** Frontend / UX (Regression from `PORT-PERF-001` fix)
- **Affected files:**
  - `src/components/Lightbox.tsx` (lines 113–137)
  - `next.config.ts` (lines 33–35)
- **Observed behaviour:**
  1. Opening the Lightbox on `/projects/valo` at `1440×900` (`2× DPR`) renders the enlarged Valo desktop screenshot at **less than half the width of the original inline image** behind it (visually tiny `~426×300` CSS px box centered in a huge dark modal).
  2. `Lightbox.tsx` passes `quality={85}` on lines 119 & 134, while `next.config.ts` does not configure `images.qualities`. In Next.js 16.4.6, hitting `/_next/image?...&q=85` directly returns **`HTTP/1.1 400 Bad Request`** (and emits dev warnings / silently falls back to `q=75` in production).
- **Expected behaviour:** Clicking "Inspect larger image" must display the image as large as fits comfortably within `92vw × 82vh` (preserving aspect ratio cleanly on both `1×` and `2×` Retina displays) and request only configured quality values.
- **Evidence:**
  - Direct `curl -sI` against local `next start` (`16.4.6`):
    - `/_next/image?url=%2Fvalo%2Fday-light-desktop.jpg&w=1920&q=85` → **`HTTP/1.1 400 Bad Request`**
    - `/_next/image?url=%2Fvalo%2Fday-light-desktop.jpg&w=1920&q=75` → **`HTTP/1.1 200 OK`**
  - Visual proof in captured `2× DPR` screenshot `v2/10-valo-lightbox.png`: the modal image is visibly **much smaller** than the Valo screenshot visible through the translucent backdrop behind it!
  - Root inspection: `Lightbox.tsx` line 135 applies `w-auto h-auto max-w-[94vw] max-h-[82vh]` to a `<Image>` with `srcset` width descriptors inside a flex container; browsers apply intrinsic density scaling (`naturalWidth / DPR`) when `width: auto` resolves on `srcset` images, halving rendered dimensions on Retina screens.
  - Reference: Next.js 16 Image `qualities` configuration (`node_modules/next/dist/docs/01-app/03-api-reference/02-components/image.md`).
- **Reproduction steps:**
  1. Open `/projects/valo` on any Retina MacBook (or Playwright with `deviceScaleFactor: 2`).
  2. Click the Valo desktop screenshot to open the Lightbox.
  3. Observe the lightbox image is smaller than the inline card behind it.
  4. Run `curl -sI "http://127.0.0.1:3099/_next/image?url=%2Fvalo%2Fday-light-desktop.jpg&w=1920&q=85"`.
- **Root cause:** `w-auto h-auto` inside a flex container without an explicit sizing wrapper lets browser `srcset` intrinsic-density sizing shrink the `<img>` on HiDPI screens, and `images.qualities: [75, 85]` was omitted from `next.config.ts`.
- **Impact:** Breaks the core purpose of `LightboxTrigger` ("Inspect larger image") for every macOS/iOS/HiDPI visitor (the majority of design recruiters).
- **Recommended implementation:**
  1. In `next.config.ts`, add `qualities: [75, 85]` inside `images` (or remove `quality={85}` in `Lightbox.tsx` and use the default `75`).
  2. In `Lightbox.tsx` (non-`tallScroll` branch), give the wrapper container explicit viewport-bounded dimensions (`relative w-[92vw] max-w-6xl h-[82vh]`) and render `<Image src={src} alt={alt} fill sizes="(max-width: 1280px) 92vw, 1152px" className="object-contain rounded-lg" />`! Using `fill` + `object-contain` inside an explicit `w-[92vw] max-w-6xl h-[82vh]` box guarantees full-size crisp scaling at exact aspect ratio on **both** `1×` and `2×`/`3×` Retina screens regardless of source dimensions.
- **Acceptance criteria:**
  - Opening the Lightbox on `/projects/valo` at `1440×900` (`deviceScaleFactor: 2`) renders the image at `>= 900px` wide (or fills `82vh` height for portrait images), strictly larger than the inline preview.
  - Zero `400 Bad Request` responses from `/_next/image`.
- **Regression tests:** Playwright test with `deviceScaleFactor: 2` opening Lightbox on `/projects/valo` and asserting lightbox image rendered width `>= 900` and `naturalWidth > 0`.

---

### `PORT-V2-002`

- **Title:** Winter-solstice E2E test time-bomb: `audit.spec.ts` asserts `"Daylight"` which fails every Dec 6–Jan 6 in Tampere (`61.5° N`)
- **Priority:** P1
- **Confidence:** High
- **Category:** QA / Data Accuracy
- **Affected files:**
  - `tests/e2e/audit.spec.ts` (line 61)
  - `src/lib/solar.ts` (lines 163–169)
- **Observed behaviour:** `tests/e2e/audit.spec.ts` line 61 tests toggling from night back to light mode via the header button and asserts:
  ```ts
  const valueTextDay = await slider.getAttribute("aria-valuetext")
  expect(valueTextDay).toContain("Daylight")
  ```
  On `2026-12-02`, Tampere solar noon reaches `+6.48°` (`> 6°` → `"Daylight"`), so the test passes *today*. However, verified directly against `src/lib/solar.ts`:
  - `2026-12-21` `dayHour: 12.38` → `{"time":"12:22","phase":"Golden hour","phaseId":"golden","isDay":true}` (because winter solstice solar noon at `61.5° N` peaks at `+5.06°`, below the `6°` golden-hour cutoff!).
  Therefore, `npm run test:e2e` will automatically fail for an entire month every winter (~Dec 6 to Jan 6).
- **Expected behaviour:** Both the E2E test and UX must recognize that in Tampere mid-winter, peak midday light is legitimately `"Golden hour"` (`isDay: true`, sun above horizon) as well as `"Daylight"`.
- **Evidence:** Direct Node execution of `src/lib/solar.ts`:
  - `2026-12-02`: `dayHour: 12.21` → `"Daylight"` (`isDay: true`)
  - `2026-12-21`: `dayHour: 12.38` → `"Golden hour"` (`isDay: true`)
  - `2026-06-21`: `nightHour: 1.46` → `"Blue twilight"` (`isDay: false`)
- **Reproduction steps:** Mock system clock to `2026-12-21` in Playwright (`page.clock.install({ time: new Date('2026-12-21T12:00:00Z') })`) and run `audit.spec.ts` test #3 — line 61 fails (`Expected substring: "Daylight", Received string: "12:22, Golden hour"`).
- **Root cause:** Test asserted a single literal phase string (`"Daylight"`) instead of matching any valid daytime phase (`/(Daylight|Golden hour)/`).
- **Impact:** Deterministic CI failure every December–January without any code changes.
- **Recommended implementation:** Update `tests/e2e/audit.spec.ts` line 61 to `expect(valueTextDay).toMatch(/Daylight|Golden hour/)` (and verify the hour is between `11:00` and `14:59`), and add a winter-solstice clock-mock test case.
- **Acceptance criteria:** E2E test passes under mocked dates `2026-12-21`, `2026-06-21`, and `2026-03-20`.
- **Regression tests:** Add a parameterized clock-mock assertion in `audit.spec.ts`.

---

### `PORT-UX-004` *(Still Unresolved from V1)*

- **Title:** `ChapterRail` still highlights the wrong (previous) section when clicking chapter anchor links (`200px` scroll landing > `148px` threshold)
- **Priority:** P2
- **Confidence:** High
- **Category:** UX / Frontend
- **Affected files:**
  - `src/components/ChapterRail.tsx` (lines 27–38)
  - `src/app/globals.css` (line 55: `scroll-padding-top: 5.5rem` = `88px`)
  - `src/components/CaseStudyPrimitives.tsx` (line 107: `scroll-mt-28` = `112px`)
- **Observed behaviour:** Although V2 replaced `IntersectionObserver` with a `scroll` listener + bottom-of-page fallback (which fixed bottom activation!), clicking `"The QR handoff pivot"` (`#handoff`) in `ChapterRail` on `/projects/talos` scrolls `#handoff` to `getBoundingClientRect().top === 200px`. Why `200px`? Because CSS adds `html`'s `scroll-padding-top: 5.5rem` (`88px`) **plus** `StoryBlock`'s `scroll-mt-28` (`112px`) = **`200px`**! As the smooth scroll finishes, `updateActive()` checks `el.getBoundingClientRect().top <= 148`, sees `200 > 148`, and **overwrites `activeId` back to `"Why fake empathy fails"` (the previous chapter!)**.
- **Expected behaviour:** Clicking any chapter link in `ChapterRail` must land cleanly below the `64px` sticky header (`~96–112px`, not double-padded to `200px`) and keep the clicked chapter active (`aria-current="location"`).
- **Evidence:** Live Playwright test on `/projects/talos`:
  - Clicked `ChapterRail` link `"The QR handoff pivot"` → waited 900ms → measured `handoffTop: 200`, `active: "Why fake empathy fails"`.
- **Reproduction steps:**
  1. Open `/projects/talos` at `1440×900`.
  2. Click `"The QR handoff pivot"` in the left `ChapterRail`.
  3. Wait ~0.6s for smooth scroll to settle — observe the highlight snaps back to `"Why fake empathy fails"`.
- **Root cause:** Double scroll offset (`scroll-padding-top: 88px` on `html` + `scroll-mt-28` `112px` on `StoryBlock` = `200px`) exceeds `ChapterRail.tsx`'s `<= 148px` cutoff.
- **Impact:** Clicking a section in the table of contents visibly highlights the *wrong* section every time.
- **Recommended implementation:**
  1. Remove redundant `scroll-mt-28` from `StoryBlock` (relying consistently on `html { scroll-padding-top: 6rem }` = `96px`) **OR** set `scroll-mt-6` (`24px`) so anchor targets consistently land at `~96–112px`, AND set `ChapterRail`'s activation threshold to `<= 160` (or `<= window.innerHeight * 0.25`) so there is generous headroom above the landing offset.
- **Acceptance criteria:** Clicking every chapter link on `/projects/talos` and `/projects/valo` settles with that exact link carrying `aria-current="location"` after 1 second.
- **Regression tests:** Add a Playwright test in `audit.spec.ts` clicking each `ChapterRail` link on `/projects/talos` and asserting `aria-current="location"` after scroll settles.

---

### `PORT-V2-003`

- **Title:** `LightboxTrigger` omits background `inert` when open, and closed mobile drawer remains in DOM with `role="dialog" aria-modal="true"`
- **Priority:** P2
- **Confidence:** High
- **Category:** Accessibility
- **Affected files:**
  - `src/components/Lightbox.tsx` (lines 29–65)
  - `src/components/SiteHeader.tsx` (lines 214–228)
- **Observed behaviour:**
  1. When `LightboxTrigger` opens, `<header>`, `<main id="main-content">`, and `<footer>` are NOT set to `inert` (`mainInert: false`), unlike `SiteHeader`'s mobile drawer fix—allowing screen-reader virtual-cursor navigation to escape the modal overlay.
  2. `SiteHeader.tsx` keeps `#mobile-nav-drawer` permanently mounted with `role="dialog" aria-modal="true"` even when closed (`menuOpen === false`), resulting in 2 `[role="dialog"]` elements in the DOM whenever a Lightbox opens.
- **Expected behaviour:** Opening `LightboxTrigger` should mark background landmarks (`header`, `#main-content`, `footer`) `inert` until closed, and `#mobile-nav-drawer` should only expose `role="dialog"` / `aria-modal="true"` when `menuOpen` is `true` (or be conditionally rendered when open).
- **Evidence:** Live Playwright query on `/projects/valo` with Lightbox open: `dialogCount: 2`, `mainInert: false`.
- **Reproduction steps:** Open `/projects/valo`, click an image to open the Lightbox, and inspect `document.querySelectorAll('[role="dialog"]').length` and `#main-content`'s `inert` attribute.
- **Root cause:** Background `inert` handling added to `SiteHeader.tsx` was not mirrored in `Lightbox.tsx`; mobile drawer kept `role="dialog"` unconditionally for opacity transition.
- **Impact:** Screen-reader virtual cursors can leak behind open Lightbox modals, and DOM/accessibility tooling sees a hidden closed dialog permanently mounted.
- **Recommended implementation:**
  - Mirror `SiteHeader.tsx`'s `inert` landmark toggle inside `Lightbox.tsx`'s `useEffect` (saving/restoring prior `inert` state).
  - In `SiteHeader.tsx`, set `role={menuOpen ? "dialog" : undefined}` and `aria-modal={menuOpen ? true : undefined}` (or conditionally render the drawer with animated enter/exit via `AnimatePresence`).
- **Acceptance criteria:** While Lightbox is open, `#main-content` has `inert` and `document.querySelectorAll('[role="dialog"]').length === 1`.
- **Regression tests:** Assert `inert` on `#main-content` in the Lightbox test in `audit.spec.ts`.

---

### `PORT-V2-004` *(Partial Follow-Up from `PORT-UX-002`)*

- **Title:** `CornerArrow` still clips ~10 px over bright white screenshot corners on filtered `Valo` and `PlayPal` cards, and `MyTown` tile shows thick white Figma artboard padding
- **Priority:** P2
- **Confidence:** High
- **Category:** Design
- **Affected files:**
  - `src/components/ProjectShowcase.tsx` (lines 314–329, 363–380, 460–477)
- **Observed behaviour:**
  1. `CornerArrow` sits at `top-4` (`16px`) with height `2.35rem` (`37.6px`), so its bottom edge reaches **`53.6px`** from the top of `.stage-card`. Yet `StandardProjectTile` gives `Valo` (line 462) and `PlayPal` (line 365) `pt-11` (`44px`), leaving ~10 px of the translucent-white arrow bleeding onto Valo's bright paper UI (`Settings`) and PlayPal's white top-right frame.
  2. `MyTown` (`03-home-light-row3-mytown-cityloop.png`) renders `/home.png` inside a `bg-white` container whose source PNG already contains wide white margins around the two phones—making it look like a flat white slide compared to the crisp dark hardware frames of `Kajo`, `Talos`, and `CityLoop`.
- **Expected behaviour:** `CornerArrow` must sit cleanly in the top bezel (`pt-14` = `56px`+) or use a crisp dark pill (`lightOnDark={false}`) whenever overlapping light content; `MyTown` should crop/frame cleanly without double white borders.
- **Evidence:** Visual proof in `v2/07-home-filter-live-software.png` (top-left Valo arrow overlapping pale paper corner) and `v2/03-home-light-row3-mytown-cityloop.png` (MyTown double white margins + PlayPal bottom-left arrow clipping white frame).
- **Reproduction steps:** Inspect `/` Row 3–4 and `"Live software"` filter view at `1440×900`.
- **Root cause:** `pt-11` (`44px`) < `16px + 37.6px` (`53.6px`).
- **Impact:** Minor but noticeable visual sloppiness on hover/preview cards.
- **Recommended implementation:** Increase top padding to `pt-14` (`56px`) on `StandardProjectTile` stages using top `CornerArrow` (or switch to a clean header bar strip matching `ValoStage`/`KajoStage`), and crop excess white outer margin from `/home.png` (or display it inside a subtle `#F4F5F7` canvas frame with balanced padding).
- **Acceptance criteria:** Zero overlap between `CornerArrow` and inner light screenshots on any card in `"All"` or filtered views.
- **Regression tests:** Visual bounding-box check in Playwright ensuring `arrow.bottom <= mediaWrapper.top` on stages with top bezels.

---

### `PORT-V2-005`

- **Title:** Minor DX & repo hygiene: hardcoded local `/Users/primary/...` path in `playwright.config.ts`, dead `::view-transition-*` CSS, and Vite CJS warning on `vitest.config.ts`
- **Priority:** P3
- **Confidence:** High
- **Category:** Frontend / DX
- **Affected files:**
  - `playwright.config.ts` (lines 4–5)
  - `vitest.config.ts`
  - `src/app/globals.css` (lines 182–189)
- **Observed behaviour:**
  1. `playwright.config.ts` hardcodes `"/Users/primary/Library/Caches/ms-playwright/..."` in a public repository (leaking local username path).
  2. `vitest.config.ts` triggers a Vite warning on every `npm test` run (`ESM syntax in a file loaded as CommonJS`).
  3. `globals.css` retains unused `::view-transition-old(root)` / `::view-transition-new(root)` rules while `TransitionLink.tsx` no longer triggers View Transitions (note: if implementing real View Transitions in `PORT-DES-001`, actively use and customize these rules instead of deleting them!).
- **Expected behaviour:** Resolve Chromium path via `process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH` or `os.homedir()` (never hardcoded `/Users/<username>`), rename `vitest.config.ts` → `vitest.config.mts`, and keep only active CSS rules.
- **Evidence:** `npm test` stdout warning; `playwright.config.ts` lines 4–5; `globals.css` lines 182–189.
- **Reproduction steps:** Read `playwright.config.ts` and run `npm test`.
- **Root cause:** Local quick-fix path committed during V1 test setup.
- **Impact:** Minor professionalism/noise issue in public GitHub repo and test logs.
- **Recommended implementation:** Replace hardcoded path with `process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH` (or `path.join(os.homedir(), ...)`), rename `vitest.config.ts` → `vitest.config.mts`, and wire `::view-transition-*` actively under `PORT-DES-001`.
- **Acceptance criteria:** `npm test` runs with zero warnings; `grep -rn "/Users/" .` returns nothing in tracked files.
- **Regression tests:** N/A.

---

### Part 2 — Chief Design Officer & Motion Craft Findings (Elevating from "Clean AI Template" to Award-Caliber Portfolio)

---

### `PORT-DES-001`

- **Title:** Zero motion choreography, abrupt page cuts, and flat filter/tab switches make the portfolio feel static and lifeless
- **Priority:** P1
- **Confidence:** High
- **Category:** Design / UX / Motion Craft
- **Affected files:**
  - `package.json` (add lightweight `motion` — `motion/react` with `LazyMotion`)
  - `src/components/TransitionLink.tsx`
  - `src/components/ProjectShowcase.tsx`
  - `src/components/InteractiveCompare.tsx`
  - `src/components/CityLoopScreens.tsx`
  - `src/components/Reveal.tsx`
  - `src/app/globals.css`
  - `next.config.ts`
- **Observed behaviour:** Navigating between pages hard-cuts with zero continuity. Clicking Work filters (`All` / `Live software` / `Design systems` / `Research & AI`) violently unmounts and remounts the entire DOM grid with zero spatial transition. Switching `ValoStage` (`Day UI`/`Dark UI`), `KajoStage` (`Night`/`Red vision`), `InteractiveCompare`, or `CityLoopScreens` hard-swaps screenshots and tab backgrounds instantly with no sliding thumb or crossfade. Only a single section on the entire site (`#about`) has any scroll entrance animation.
- **Expected behaviour:** A design-engineer portfolio targeting Awwwards / top European product teams must feel **fluid, spring-responsive, and physically continuous**—where every state change (filter switch, mode toggle, tab switch, modal open, route navigation) is choreographed with restrained, 60–120fps physics while honoring `prefers-reduced-motion: reduce` and instant first paint.
- **Evidence:**
  - `src/components/TransitionLink.tsx` is an empty 11-line pass-through around `<Link>`.
  - `src/components/ProjectShowcase.tsx` swaps `{filter === "all" ? ... : ...}` with zero `AnimatePresence` or `layout` animation.
  - Industry benchmark research (Awwwards SOTD 2025–2026 design-engineer craft — Emil Kowalski / Rauno Freiberg / Linear / Studio Freight): shared-element `layoutId` spring pills, masked editorial line-reveals, native CSS View Transitions / scroll-driven compositor timelines, and physics-driven micro-interactions are the defining hallmark separating memorable portfolios from static templates.
- **Reproduction steps:** Click through filters, Day/Dark toggles, `InteractiveCompare` tabs, and case study links on `/`.
- **Root cause:** V1 prioritized stripping out bloat and stabilizing markup, leaving behind an overly austere, un-choreographed static shell.
- **Impact:** Visitors perceive the site as "basic / AI-generated" despite strong underlying projects and engineering rigor.
- **Recommended implementation:**
  1. **Install `motion`** (`motion/react`) wrapped once in `<MotionConfig reducedMotion="user">` + `<LazyMotion features={domAnimation} strict>` at root client shell (~15–18 KB gzipped, zero SSR/LCP penalty).
  2. **Shared-element `layoutId` springs (`stiffness: 420, damping: 32`):**
     - Work filter bar active underline glides smoothly between `"All"`, `"Live software"`, `"Design systems"`, `"Research & AI"`.
     - `ValoStage` (`Day UI` ↔ `Dark UI`) and `KajoStage` (`Night` ↔ `Red vision`) segmented controls get a tactile sliding thumb (`layoutId`) + crossfade/scale (`0.985 → 1`, `220ms`) on the product screenshot (`AnimatePresence mode="wait"` or layered crossfade so there's zero flicker!).
     - `InteractiveCompare` and `CityLoopScreens` tab pills get a gliding `layoutId` pill + smooth crossfade + directional slide (`x: ±14px`) on image and caption switch.
  3. **Fluid Work Grid Re-layout:** Wrap project rows/tiles in `AnimatePresence mode="popLayout"` / gentle opacity+y stagger (`0.28s`, `ease: [0.22, 1, 0.36, 1]`) when switching filters so filtering feels buttery instead of jarring.
  4. **Masked Editorial Hero Entrance (CSS-first, LCP-safe):** Keep hero `<h1>` immediately painted (`opacity: 1` for LCP/SSR) and animate subtle upward mask reveal + micro-stagger on supporting elements (`TampereHorizon`, Work Row 1) with `@media (prefers-reduced-motion: no-preference)`.
  5. **Real Native Page Transitions:** Enable Next.js 16 `experimental: { viewTransition: true }` + React 19 `<ViewTransition>` (check exact API in `node_modules/next/dist/docs/` before wiring!) so `/` ↔ `/projects/*` gets genuine, synchronized cross-route morph/crossfade with zero double-flash.
  6. **Lightbox Spring Zoom:** Animate Lightbox backdrop fade + image scale (`0.94 → 1` spring) and subtle exit animation (`AnimatePresence`).
- **Acceptance criteria:**
  - Every segmented control, filter bar, and tablist has a smooth gliding active indicator (`layoutId`).
  - Switching `ValoStage` / `KajoStage` / `InteractiveCompare` modes crossfades cleanly with zero flicker.
  - Route transitions crossfade smoothly without double-flashing.
  - Turning on `prefers-reduced-motion: reduce` disables all motion instantaneously; Lighthouse Performance remains `>= 90` and `axe-core` stays at 0 violations.
- **Regression tests:** Playwright tests verifying rapid filter/tab clicks don't get stuck in exiting states and `prefers-reduced-motion: reduce` keeps all content visible.

---

### `PORT-DES-002`

- **Title:** Hero lacks signature personality ("AI editorial template" feel) and undersells `TampereHorizon` as a tiny 10 px bar
- **Priority:** P1
- **Confidence:** High
- **Category:** Design / Visual Identity
- **Affected files:**
  - `src/app/page.tsx` (lines 10–36)
  - `src/components/TampereHorizon.tsx`
  - `src/lib/solar.ts`
  - `src/app/globals.css`
- **Observed behaviour:** Look at `v2/01-home-light-hero.png` and `v2/08-home-dark-hero.png`:
  - The top of the site is a generic `Newsreader` headline + 3-line bio on flat solid `#F7F7F4` / `#0B0C0F` with a tiny `10px`-high bar (`TampereHorizon`) stranded in the bottom-right corner.
  - Nothing visually conveys *who Garv is* or *why his craft is different* within the first 2 seconds.
- **Expected behaviour:** The hero should immediately signal **"Nordic design engineer with Braun/Dieter-Rams tactile craft"**—using `TampereHorizon` as a genuinely delightful, interactive **Solar Arc Instrument** paired with subtle, atmospheric sky responsiveness (never loud or gimmicky—calm, tactile, unforgettable).
- **Evidence:** Visual review of `v2/01-home-light-hero.png` and `v2/08-home-dark-hero.png`.
- **Reproduction steps:** Load `/` on desktop (`1440×900`) in Light and Dark mode and compare first impression against top design-engineer portfolios (Rauno Freiberg, Paco Coursey, Emil Kowalski, Linear).
- **Root cause:** The V1 redesign deliberately stripped away visual character to avoid clutter, over-correcting into stark flatness.
- **Impact:** Directly drives the owner's impression that the portfolio "looks a bit AI / basic / not fun."
- **Recommended implementation:**
  1. **Elevate `TampereHorizon` into a Tactile Miniature Solar Instrument Card** (still compact so Work Row 1 stays visible above the fold!):
     - Render a crisp **curved SVG solar altitude arc** (`00:00 → 24:00`) crossing a dashed `0°` horizon line, showing real Tampere (`61.4978° N`) solar elevation curve for today's date (`computeSolarElevationDeg` is ALREADY built in `src/lib/solar.ts`!).
     - Place a glowing tactile sun/moon orb directly **on the elevation curve** (rising above the horizon line in day/golden hour, dipping below in twilight/night!) that the user can **scrub smoothly horizontally with pointer or keyboard**!
     - Display crisp tabular telemetry: live `Tampere · 61.5° N`, scrubbed time (`12:12 EET`), solar altitude (`+6.5°`), and phase (`Daylight` / `Golden hour` / `Blue twilight` / `Night`), plus a subtle `"Live"` pill to snap back to Tampere's actual current local time!
  2. **Subtle Atmospheric Hero Sky Glow:** Tie a delicate radial CSS gradient behind the hero (`pointer-events: none`, opacity `0.08–0.14`) to the scrubbed solar phase (warm pale gold in golden hour, crisp Nordic daylight mist in day, cool twilight indigo in blue hour, deep aurora-hinted midnight slate at night)—making dragging the sky *physically transform the atmosphere of the page* while preserving 100% WCAG AA text contrast!
  3. **Radial Theme-Switch Ripple:** When crossing sunrise/sunset or clicking the `SiteHeader` sun/moon toggle (with `prefers-reduced-motion: no-preference`), trigger a crisp circular View Transition clip-path wipe (`clip-path: circle(0% at x y) → circle(150% at x y)`) originating from the clicked toggle/sun orb! (Classic Awwwards micro-delight, ~25 lines of CSS + JS, instant fallback when unsupported.)
  4. **Subtle Tactile Surface Craft:** Add an ultra-fine `1px` architectural hairline grid/tick accent or micro-grain surface on `.stage-card` frames (pure CSS SVG data-URI or radial gradient, zero image bytes) so surfaces feel printed/machined rather than flat browser defaults.
- **Acceptance criteria:**
  - `TampereHorizon` plots the actual computed solar elevation curve for Tampere today, with the interactive orb tracking the curve above/below the horizon line.
  - Work Row 1 (`Valo` + `Kajo`) remains clearly visible above the fold at `1440×900`.
  - All hero text maintains `>= 4.5:1` WCAG 2.2 AA contrast across every scrubbed phase and both themes.
- **Regression tests:** Playwright test dragging the solar arc instrument, verifying live altitude/phase readout updates, theme shifts on horizon crossing, and zero `axe-core` contrast violations.

---

### `PORT-DES-003`

- **Title:** Showcase cards lack depth, dark-mode separation, hover micro-choreography, and living data-viz animations
- **Priority:** P2
- **Confidence:** High
- **Category:** Design / Visual Hierarchy
- **Affected files:**
  - `src/components/ProjectShowcase.tsx`
  - `src/app/globals.css`
- **Observed behaviour:**
  1. In dark mode (`v2/08-home-dark-hero.png`), `KajoStage` (`#070B14`) and `TalosFullStage` (`#0B130D`) nearly merge into the `#0B0C0F` page background with no rim border, specular highlight, or hover elevation.
  2. Every card has the exact same flat `scale(1.022)` hover—even rich multi-device stages like `TalosFullStage` (4 phones) and `CityLoop` (2 phones) move as one rigid flat bitmap instead of subtle layered parallax lift.
  3. The two research showcase cards (`Noise & Reaction Time` and `EEG ADHD Classification`, `v2/04-home-light-row4-3col.png`) are completely static bars and a static `<polyline>`—missing an effortless opportunity for living visual storytelling.
- **Expected behaviour:** Cards should have unmistakable hardware-grade physicality, clear dark-mode rim separation, nuanced hover choreography, and animated data visualizations on enter/hover.
- **Evidence:** Visual inspection of `v2/08-home-dark-hero.png` (Kajo card edge almost invisible against `#0B0C0F`) and `v2/04-home-light-row4-3col.png`.
- **Reproduction steps:** Toggle Dark mode on `/` and hover across all 8 project tiles.
- **Root cause:** Dark stage cards omit `ring-1 ring-white/10` / top inner specular border and use uniform hover CSS.
- **Impact:** Makes dark mode feel muddy and makes the portfolio grid feel flat and mechanical.
- **Recommended implementation:**
  1. **Specular Card Framing & Cursor Spotlight:** Add `border border-black/8 dark:border-white/12` plus a subtle inner top highlight (`shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]`) on all `.stage-card` frames, and a lightweight pointer-following radial spotlight (`--mx`, `--my` CSS variables updated via `onPointerMove`, `opacity: 0 → 1` on hover) that casts a soft sheen along the card surface/edge.
  2. **Layered Multi-Device Hover Lift:** On `TalosFullStage` (4 phones) and `CityLoop` / `KajoStage` (2 phones), give each phone its own subtle hover lift (`group-hover:-translate-y-2`, `group-hover:-translate-y-4`, staggered transition delays) so the phones feel like real stacked objects rather than a flattened PNG.
  3. **Contextual Hover Affordance:** Morph the top-right `CornerArrow` smoothly on card hover into an expanding micro-pill (`"Case study ↗"` or smooth arrow slide-out/slide-in icon swap where the old `↗` exits top-right and a fresh `↗` enters bottom-left—iconic design-engineer micro-interaction!).
  4. **Living Data Visualizations:**
     - `EEG ADHD` card: animate the 19-channel SVG waveform `stroke-dashoffset` draw-in on viewport enter and subtle glow trace on card hover.
     - `Noise & Reaction Time` card: animate the 3 reaction-time bars smoothly from `scaleX(0) → scaleX(1)` on viewport enter and highlight the `+6 ms vs p = .020` contrast cleanly on hover.
- **Acceptance criteria:**
  - Every card has crisp edge definition in both Light and Dark modes.
  - Hovering multi-phone stages produces layered, smooth GPU-composited (`transform`-only) depth motion.
  - Research data cards animate cleanly once on viewport entry (and render statically under `prefers-reduced-motion: reduce`).
- **Regression tests:** Playwright dark-mode visual check + `axe-core` contrast sweep.

---

### `PORT-DES-004`

- **Title:** About section has a large bottom-left whitespace imbalance, undersized avatar, and flat footer interaction
- **Priority:** P2
- **Confidence:** High
- **Category:** Design / Layout & UX
- **Affected files:**
  - `src/app/page.tsx` (lines 41–167)
  - `src/components/SiteFooter.tsx`
  - `src/components/CopyEmail.tsx`
- **Observed behaviour:** Look at `v2/05-home-light-about-footer.png`:
  - The left column (portrait + 3 short paragraphs) ends ~300 px higher than the right column (4 experience entries + 2 skill columns), leaving a giant empty void on the bottom-left of `#about`.
  - The portrait (`garv_face.jpg`) is a small `80×80px` circle with washed-out `grayscale-[15%]`, giving very little human warmth.
  - `CopyEmail` swaps plain text `"Click address to copy"` → `"Copied to clipboard"` with no tactile icon animation or press feedback.
- **Expected behaviour:** Balanced two-column reading rhythm with zero awkward bottom-left void, warmer human presence, clear internship-availability signal, and tactile micro-interactions in the footer CTA.
- **Evidence:** Visual proof in `v2/04-home-light-row4-3col.png` and `v2/05-home-light-about-footer.png`.
- **Reproduction steps:** Scroll to `#about` and `#contact` at `1440×900`.
- **Root cause:** Non-sticky shorter left column paired with taller stacked right column.
- **Impact:** Bottom third of the homepage feels like an unfinished Google Doc / resume dump rather than a deliberate closing statement.
- **Recommended implementation:**
  1. Make the left column of `#about` **`lg:sticky lg:top-28`** so Garv's portrait and narrative glide smoothly alongside the scrolling Experience & Methods timeline—completely eliminating the bottom-left whitespace void!
  2. Give the portrait slightly more editorial presence (`w-24 h-24` or soft-rounded editorial portrait card without `grayscale-[15%]`) paired with a calm, subtle live availability status dot (pulsing gently only when `prefers-reduced-motion: no-preference`): `"Open for UX/UI & Product Design internships · Tampere / EU"`.
  3. Upgrade `CopyEmail.tsx` with a tactile copy icon that morphs smoothly into an animated SVG checkmark (`pathLength: 0 → 1`) + brief pill confirmation + gentle `active:scale-[0.98]` press feel.
- **Acceptance criteria:**
  - Zero large empty void under the left `#about` column at `1440×900`.
  - Clicking email animates icon morph + announces status to screen readers (`role="status"`).
- **Regression tests:** Playwright check verifying `CopyEmail` feedback & `aria-live` announcement.

---

### `PORT-DES-005`

- **Title:** Case study pages lack scroll-reading progress affordance, gliding `ChapterRail` physics, and fluid scroll feel
- **Priority:** P2
- **Confidence:** High
- **Category:** UX / Motion Craft
- **Affected files:**
  - `src/components/SiteHeader.tsx`
  - `src/components/ChapterRail.tsx`
  - `src/components/CaseStudyPrimitives.tsx`
  - `src/app/globals.css`
- **Observed behaviour:** Long case studies (`Valo`, `Kajo`, `Talos`, `MyTown`, `CityLoop`, `Noise`, `EEG`) have zero reading-progress feedback in the sticky header (especially on mobile/tablet where `ChapterRail` is hidden!), the desktop `ChapterRail` active bar snaps abruptly between items instead of gliding smoothly, and `NextProjectNav` cards have only a plain text color hover.
- **Expected behaviour:** Case studies should feel like crafted interactive editorial essays: a crisp hairline reading-progress bar across the sticky header, a smoothly gliding `ChapterRail` active indicator (`layoutId`), subtle scroll-linked visual rhythm, and magnetic/interactive `NextProjectNav` transitions.
- **Evidence:** Inspection of `v2/09-valo-dark-compare.png`, `SiteHeader.tsx`, `ChapterRail.tsx`, `CaseStudyPrimitives.tsx`.
- **Reproduction steps:** Scroll through `/projects/valo` on desktop and mobile (`375×812`).
- **Root cause:** Pure static markup with no scroll-driven progress affordance or spring rail tracking.
- **Impact:** Case studies feel flat compared to the interactive quality of the products (`Valo`, `Kajo`, `Talos`) being showcased inside them.
- **Recommended implementation:**
  1. **Zero-JS CSS Scroll-Driven Reading Progress Bar:** On `/projects/*` routes (`Boolean(currentProject)` in `SiteHeader.tsx`), render a crisp `2px` progress hairline pinned to the bottom edge of `<header>` driven by pure CSS `@supports (animation-timeline: scroll())` (`transform: scaleX(0) → scaleX(1)`, `transform-origin: left`, `animation-timeline: scroll(root)`) with clean JS fallback or graceful omit on unsupported browsers—120fps compositor thread, zero React re-renders!
  2. **Gliding `ChapterRail` Indicator:** Give the `2px` active indicator bar inside `ChapterRail.tsx` a `motion.span layoutId="chapter-rail-active"` spring transition (`stiffness: 420, damping: 34`) so it visibly glides up and down the rail as you read!
  3. **Upgraded `NextProjectNav`:** Add subtle directional arrow slide (`group-hover:-translate-x-1` / `group-hover:translate-x-1`) and subtle hover surface lift so moving to the next project feels inviting and intentional.
  4. **Optional Silky Desktop Scroll (`lenis`):** Consider adding lightweight `lenis` (~5 KB gzipped) strictly on desktop fine-pointer devices (`matchMedia('(pointer: fine)')`) with `prefers-reduced-motion: no-preference`, ensuring it pauses automatically when `Lightbox` or mobile drawer locks `document.body.style.overflow = "hidden"` and syncs cleanly with anchor links (`#work`, `#about`, `#handoff`). *(Mark as optional/high-craft enhancement—verify zero regressions on `ChapterRail` and `scrollIntoView` before shipping!)*
- **Acceptance criteria:**
  - Sticky header displays a smooth reading progress bar on all 8 `/projects/*` routes (both desktop and mobile), hidden on `/`.
  - `ChapterRail` active indicator glides smoothly and accurately tracks both scrolling and anchor clicks (combining with `PORT-UX-004`).
- **Regression tests:** Playwright test verifying progress bar presence on `/projects/valo`, absence on `/`, and accurate `ChapterRail` active tracking on anchor click + scroll.

---

## E. Architecture and Engineering Review

### What Improved Dramatically in V2
- **Clean modularization:** Extracting `src/lib/solar.ts`, `src/lib/theme.ts`, and `src/lib/metadata.ts` removed duplication and created clean, unit-testable domain modules.
- **Real astronomical engine:** `src/lib/solar.ts` implements proper NOAA solar elevation math for Tampere (`61.4978° N, 23.7610° E`) with `Europe/Helsinki` timezone/DST resolution and unified 288-slice band + label coupling.
- **Zero-vulnerability production dependencies:** Upgrading to Next.js `16.4.6` eliminated all 6 production vulnerabilities (`npm audit --omit=dev` = 0).
- **11 MB asset discipline:** Pruning 117 MB of dead files and resizing 12 oversized Figma PNGs fixed deployment bloat and browser memory risks.
- **Automated testing foundation:** Vitest + Playwright + `@axe-core/playwright` caught and locked down accessibility and metadata regressions.

### Remaining Structural Weaknesses
1. **E2E tests validate DOM existence, not rendered visual correctness:** Claude's Lightbox E2E test checked `expect(scrollRegion).toBeVisible()`, missing that `LightboxTrigger` rendered the image at half size on Retina (`426×300`) and requested invalid `q=85`. Future E2E tests must assert `naturalWidth > 0`, `>= 900px` modal dimensions, and zero `>= 400` network responses!
2. **Global vs. component scroll-offset conflict:** `globals.css` (`scroll-padding-top: 5.5rem`) and `CaseStudyPrimitives.tsx` (`scroll-mt-28`) stack additively (`200px`), breaking `ChapterRail`'s `148px` heuristic. Scroll offset ownership must live in **one** place.
3. **No motion system layer:** Adding `motion` (`LazyMotion` + `MotionConfig reducedMotion="user"`) with a small `src/lib/motion.ts` token file (standard spring configs, easing curves, transition presets) will prevent ad-hoc magic durations across components and keep animations cohesive like a real design system.

---

## F. Design and UX Review

### Verified Visual Wins in V2
- **Filter bar (`01-home-light-hero.png`, `11-mobile-home-light.png`):** Crisp, clean, zero scrollbars on desktop and tidy 2-row wrap on mobile.
- **Dark-mode `InteractiveCompare` (`09-valo-dark-compare.png`):** High-contrast white active pill on obsidian with crisp outlined inactive pills—night-and-day improvement over V1.
- **`KajoStage` Red Vision (`06-home-kajo-redvision.png`):** Clean desktop red-vision preview, zero clipped text.
- **Filtered `Talos Care` card (`07-home-filter-live-software.png`):** Crisp 3-phone layout instead of zoomed-in cropped text.
- **Kajo mobile strip (`kajoStripHeights`):** All 6 screens now lock to identical `193×421px` heights.

### Remaining Visual & Craft Gaps (Why It Still Needs a Creative Pass)
1. **Broken Retina Lightbox size (`10-valo-lightbox.png`):** Clicking an image actually makes it *smaller* (`PORT-V2-001`).
2. **Static, template-like feel:** Zero page transitions, zero gliding pills, zero living data-viz cards, and flat hero composition (`PORT-DES-001`, `PORT-DES-002`).
3. **Dark-mode card edge melting (`08-home-dark-hero.png`):** Kajo's `#070B14` card blends into `#0B0C0F` without specular rim borders or hover light (`PORT-DES-003`).
4. **Bottom-left About void (`05-home-light-about-footer.png`):** Sticky left column will fix the imbalance immediately (`PORT-DES-004`).
5. **Minor card bezel polish (`07-home-filter-live-software.png`, `03-home-light-row3-mytown-cityloop.png`):** `CornerArrow` still clips ~10 px over Valo/PlayPal white corners, and MyTown has double white margins (`PORT-V2-004`).

---

## G. Testing Results

| Test | Result | Evidence |
|---|---|---|
| **Production build (`npm run build`)** | **Pass** | Next.js `16.4.6` (Turbopack) compiled in `705ms`; 22/22 static routes prerendered (`BUILD_EXIT:0`). |
| **ESLint (`npm run lint`)** | **Pass** | Zero errors or warnings (`LINT_EXIT:0`). |
| **TypeScript (`npm run typecheck`)** | **Pass** | `next typegen && tsc --noEmit` exited `0` with 0 errors. |
| **Unit tests (`npm test`)** | **Pass (with Vite CJS warning)** | 5/5 tests pass in Vitest `4.1.12`; minor CJS warning on `vitest.config.ts` (`PORT-V2-005`). |
| **E2E tests (`npm run test:e2e`)** | **Pass today (Time-bomb defect)** | 16/16 Playwright tests pass on `2026-12-02`, but Test #3 breaks Dec 6–Jan 6 (`PORT-V2-002`) and missed Lightbox Retina sizing (`PORT-V2-001`) + `ChapterRail` anchor click (`PORT-UX-004`). |
| **Browser testing (independent Playwright)** | **Fail (Regressions found)** | Verified `Lightbox` Retina half-size regression (`10-valo-lightbox.png`), `/_next/image?...&q=85` returning `400 Bad Request`, `ChapterRail` anchor click reverting to previous section (`handoffTop: 200`), and `CornerArrow` 10 px overlap on Valo/PlayPal. |
| **Accessibility (WCAG 2.2 AA)** | **Pass (automated) / Minor gap** | 0 `axe-core` WCAG 2.2 AA violations across all 9 routes in both themes; minor modal polish remaining (`Lightbox` missing background `inert` + permanently mounted closed drawer `role="dialog"`, `PORT-V2-003`). |
| **Mobile responsiveness (`375×812`)** | **Pass** | Zero horizontal overflow, clean wrapping Work filter bar (`11-mobile-home-light.png`), accessible mobile drawer dialog with reachable Close button. |
| **API reliability** | **N/A** | Static portfolio with zero runtime external API calls (internal `/_next/image` checked: `q=85` returns `400`, `q=75` returns `200`). |
| **Timezone & astronomical handling (`TampereHorizon`)** | **Pass (Engine) / Fail (E2E test)** | NOAA solar math verified for Dec 2, Dec 5, Dec 21 (`Golden hour` peak), Jun 21 (`Blue twilight` trough, no astro night), and DST transitions; E2E assertion fails Dec 6–Jan 6 (`PORT-V2-002`). |
| **Security & dependency audit** | **Pass (Production)** | `npm audit --omit=dev` = **0 vulnerabilities**; all baseline security headers active and `X-Powered-By` removed. (11 dev-only advisories remain in `npm audit`). |

---

## H. Previous Version Comparison (V1 → V2)

| Previous Finding | Priority | Current Status | Verification Evidence |
|---|---|---|---|
| `PORT-SEC-001` | P1 | **Resolved** | Upgraded to `next@16.4.6`; `npm audit --omit=dev` reports `0` vulnerabilities. |
| `PORT-A11Y-001` | P1 | **Resolved** | `v2/09-valo-dark-compare.png` confirms high-contrast `#F3F4F6` active pill & outlined inactive pills in dark mode; 0 `axe-core` violations. |
| `PORT-A11Y-002` | P1 | **Resolved** | Drawer now has `role="dialog"`, `aria-modal="true"`, internal Close button focused first, background `inert`, and focus restoration to trigger (Playwright test #6). *(Minor closed-DOM cleanup logged as `PORT-V2-003`.)* |
| `PORT-UX-001` | P1 | **Resolved** | `v2/06-home-kajo-redvision.png` renders a clean `aspect-[1280/860]` desktop red-vision frame with accurate `alt` text. |
| `PORT-UX-002` | P1 | **Partially resolved** | Filtered `Talos` card fixed (`3` portrait phones in `v2/07-home-filter-live-software.png`), **but** `CornerArrow` still clips ~10 px over Valo's bright paper top-right corner (`PORT-V2-004`). |
| `PORT-UX-003` | P1 | **Resolved** | `v2/01-home-light-hero.png` and `v2/11-mobile-home-light.png` show zero scrollbars on both desktop and mobile. |
| `PORT-DATA-001` | P1 | **Resolved** | `src/lib/solar.ts` implements NOAA solar math for Tampere `61.5° N`, zero `"Polar night"` labels, exact 288-slice band/label sync, and header theme reconciliation. *(New winter-solstice E2E test bug logged as `PORT-V2-002`.)* |
| `PORT-PERF-001` | P1 | **Partially resolved (Regressed in Lightbox)** | `public/` reduced from ~170 MB to **11 MB** with all images `< 1.15 MB`. **However**, `Lightbox.tsx` `<Image w-auto h-auto quality={85}>` introduced a **P1 Retina half-size regression** (`v2/10-valo-lightbox.png`) and HTTP `400` on `q=85` (`PORT-V2-001`). |
| `PORT-FE-001` | P2 | **Resolved** | `@custom-variant dark` added in `globals.css`; `src/lib/theme.ts` syncs cross-tab `storage` events. |
| `PORT-A11Y-003` | P2 | **Resolved** | `TampereHorizon` height `32px` + full slider keys; `#B5451B` CityLoop tab (`5.30:1`); filter counts full opacity; `--selection-ink` `#0B0C0F` dark; `--ink-muted` `#5F646F` light; 0 `axe-core` violations. |
| `PORT-A11Y-004` | P2 | **Resolved** | Full WAI-ARIA `tablist`/`tab`/`tabpanel` + roving `tabIndex` + arrow/Home/End keys in `InteractiveCompare` & `CityLoopScreens` (Playwright test #5). |
| `PORT-A11Y-005` | P2 | **Resolved** | Valid `<dt>`-before-`<dd>` DOM order in `valo`/`kajo`; `CityLoopScreens` uses `<h2>`; `noise-experiment` stat titles use `<p>`; `tallScroll` lightbox has `tabIndex={0}` & `role="region"`. |
| `PORT-A11Y-006` | P2 | **Resolved** | Stretched-link pattern produces exactly 8 links for 8 projects (`audit.spec.ts` #4); `InlineStageArrow` is a plain `<span>`. |
| `PORT-SEO-001` | P2 | **Resolved** | `src/lib/metadata.ts` populates project-specific `twitter:*` and `og:site_name`/`og:locale`; `talos/opengraph-image.tsx` fixed to `2026`. |
| `PORT-SEC-002` | P2 | **Resolved** | `next.config.ts` removes `X-Powered-By` and emits all 5 baseline security headers (verified via `curl` & test #1). |
| `PORT-FE-002` | P2 | **Resolved** | Broken async `startViewTransition` wrapper removed from `TransitionLink.tsx`. |
| `PORT-FE-003` | P2 | **Resolved** | `gsap`/`@gsap/react` removed; `.claude` excluded in `tsconfig.json`; `npm run typecheck` exits `0`. |
| `PORT-UX-004` | P2 | **Still unresolved** | Clicking `"The QR handoff pivot"` in `ChapterRail` lands `#handoff` at `top = 200px` (`88 + 112px`), missing `<= 148px` and highlighting `"Why fake empathy fails"` instead! |
| `PORT-UX-005` | P2 | **Resolved** | All 6 Kajo mobile frames render at `193×421px`; Talos `emergency.png` & `settings.png` use `tallScroll`. |
| `PORT-FE-004` | P3 | **Resolved** | Shared `src/lib/theme.ts` extracted; `CopyEmail` clears timeout on unmount. |
| `PORT-SEO-002` | P3 | **Resolved** | `sitemap.ts` gives `0.9` to `valo`/`kajo`/`talos`; `not-found.tsx` exports `"Page not found"` + `noindex`. |
| `PORT-OPS-001` | P3 | **Resolved** | `.claude/launch.json` untracked, `.claude/` ignored, `public/` permissions normalized to `0644`. |
| `PORT-PERF-002` | P3 | **Resolved** | `avif`/`webp` configured in `next.config.ts`; responsive `sizes` props added across `<Image>` calls. |

---

## I. Required Implementation Order

### Batch 1: Fix V2 Regressions & Unresolved Bugs First (Mandatory Gate)
1. **`PORT-V2-001`**: Fix `LightboxTrigger` Retina sizing (`fill` + `object-contain` inside `w-[92vw] max-w-6xl h-[82vh]`) and add `qualities: [75, 85]` in `next.config.ts` (or use default `75`).
2. **`PORT-UX-004`**: Eliminate double scroll offset (`scroll-padding-top` + `scroll-mt-28` = `200px`) and align `ChapterRail` activation threshold so clicking any rail chapter reliably stays on that chapter.
3. **`PORT-V2-002`**: Fix winter-solstice assertion in `tests/e2e/audit.spec.ts` line 61 (`Daylight|Golden hour`).
4. **`PORT-V2-003`**, **`PORT-V2-004`**, **`PORT-V2-005`**: Add background `inert` to `Lightbox`, conditional `role="dialog"` on closed mobile drawer, fix `pt-14` `CornerArrow` clearance on Valo/PlayPal + MyTown framing, remove hardcoded `/Users/primary` in `playwright.config.ts`, rename `vitest.config.ts` → `vitest.config.mts`.

### Batch 2: Motion Foundation & Signature Hero (`PORT-DES-001`, `PORT-DES-002`)
1. Install `motion` (`motion/react`), add a root client `<MotionProvider>` (`<MotionConfig reducedMotion="user"><LazyMotion features={domAnimation} strict>`), and centralize spring/easing presets in `src/lib/motion.ts`.
2. Upgrade `TampereHorizon` into the **interactive 24-hour Solar Arc Instrument** (curved SVG elevation trajectory over a dashed `0°` horizon line, live Tampere clock + elevation angle + `"Live"` snap button, subtle hero `--sky-glow` ambient tint, and radial View Transition clip-path theme ripple on sun/moon toggle).
3. Enable synchronized Next.js 16 native View Transitions (`experimental: { viewTransition: true }` + `<ViewTransition>`, verifying exact API in `node_modules/next/dist/docs/`).

### Batch 3: Tactile Fluidity Across Work Grid, Tabs, Research Cards & Case Studies (`PORT-DES-001`, `PORT-DES-003`, `PORT-DES-004`, `PORT-DES-005`)
1. Add shared-element `layoutId` spring indicators to Work filter bar, `ValoStage`, `KajoStage`, `InteractiveCompare`, `CityLoopScreens`, and `ChapterRail`.
2. Add `AnimatePresence` transitions for Work filtering, `ValoStage`/`KajoStage` mode swaps, `InteractiveCompare` slide changes, and `Lightbox` open/close zoom.
3. Add dark-mode specular borders (`ring-1 ring-white/12`), cursor-following radial hover spotlight on `.stage-card`, layered multi-phone hover lift (`TalosFullStage`, `CityLoop`, `KajoStage`), arrow icon slide-swap on hover, and viewport-triggered animations on the `Noise` bar chart and `EEG` waveform.
4. Make `#about` left column `lg:sticky lg:top-28`, elevate portrait + live availability pill, upgrade `CopyEmail` with animated SVG checkmark morph, and add a pure-CSS `animation-timeline: scroll()` reading progress hairline to `SiteHeader` on `/projects/*` routes.

### Batch 4: Verification & Expanded Regression Suite
1. Expand `tests/e2e/audit.spec.ts` to assert Retina Lightbox dimensions (`>= 900px` wide, `naturalWidth > 0`), zero `>= 400` network responses, `ChapterRail` anchor-click active tracking, winter-solstice clock-mocked `TampereHorizon`, and zero `axe-core` violations across all routes in both light and dark modes (including after animation transitions settle and under `prefers-reduced-motion: reduce`).

---

## J. Implementation-Agent Handover

### 1. Concise Objective
1. Close the remaining V2 engineering/QA defects (`PORT-V2-001` through `PORT-V2-005` + unresolved `PORT-UX-004`).
2. Elevate the portfolio's visual identity, tactile depth, and motion fluidity (`PORT-DES-001` through `PORT-DES-005`) from a static, generic editorial layout into a memorable, Awwwards-caliber **Nordic design-engineer portfolio**—without sacrificing clarity, instant first paint, static prerendering, or WCAG 2.2 AA compliance.

### 2. Finding IDs to Address
- **Mandatory Engineering/QA Fixes:** `PORT-V2-001` (P1), `PORT-V2-002` (P1), `PORT-UX-004` (P2), `PORT-V2-003` (P2), `PORT-V2-004` (P2), `PORT-V2-005` (P3).
- **Mandatory Creative Direction & Motion Elevation:** `PORT-DES-001` (P1), `PORT-DES-002` (P1), `PORT-DES-003` (P2), `PORT-DES-004` (P2), `PORT-DES-005` (P2).

### 3. Affected Files
- Config & tests: `package.json`, `next.config.ts`, `playwright.config.ts`, `vitest.config.mts` (renamed from `.ts`), `tests/e2e/audit.spec.ts`, `tests/unit/portfolio.test.ts`
- Styles & layout: `src/app/globals.css`, `src/app/layout.tsx`, `src/app/page.tsx`
- New motion/provider helpers: `src/lib/motion.ts`, `src/components/MotionProvider.tsx`
- Components: `src/components/TampereHorizon.tsx`, `src/components/SiteHeader.tsx`, `src/components/ProjectShowcase.tsx`, `src/components/InteractiveCompare.tsx`, `src/components/CityLoopScreens.tsx`, `src/components/Lightbox.tsx`, `src/components/ChapterRail.tsx`, `src/components/CaseStudyPrimitives.tsx`, `src/components/CopyEmail.tsx`, `src/components/TransitionLink.tsx`, `src/components/Reveal.tsx`
- Solar helper (optional small helper to return live Helsinki hour + sampled elevation points for the SVG curve): `src/lib/solar.ts`

### 4. Root Causes Summary
- **Engineering:** `Lightbox.tsx` used `w-auto h-auto` on `srcset` `<Image>` (causing `2× DPR` Retina shrinking) + unconfigured `quality={85}` (`400 Bad Request`); `html { scroll-padding-top: 88px }` stacked with `StoryBlock` `scroll-mt-28` (`112px`) to `200px`, breaking `ChapterRail`'s `148px` cutoff; `audit.spec.ts` assumed Tampere midday is always `"Daylight"` (false Dec 6–Jan 6).
- **Design/Motion:** Pure static CSS transitions, un-choreographed DOM swaps, minimal `10px` `TampereHorizon` bar, flat dark cards with no rim light/hover depth, and non-sticky shorter left `#about` column created an overly austere, generic "AI template" feel.

### 5. Recommended Technical Approach
- Check `node_modules/next/dist/docs/` before configuring `images.qualities` and Next.js 16 `viewTransition` support (`AGENTS.md` rule).
- Use `motion` (`motion/react`) with `<LazyMotion features={domAnimation} strict>` + `<MotionConfig reducedMotion="user">`—import `m` instead of `motion` to keep JS payload minimal (~16 KB gzipped).
- Use GPU-composited properties only (`transform`, `opacity`, `clip-path`) for all animations—never animate `width`, `height`, `top`, or `left` directly on scroll.
- Use **pure CSS scroll-driven animation** (`animation-timeline: scroll(root)`) for the sticky header reading-progress bar on case study routes.
- Keep `TampereHorizon` SVG arc computation derived from `src/lib/solar.ts` (zero duplicate math) and SSR-safe (no hydration mismatch).

### 6. Dependencies & Implementation Order
Follow **Section I (Batch 1 → Batch 4)** strictly: fix `Lightbox`, `ChapterRail`, and `audit.spec.ts` first, then layer the motion system and `TampereHorizon` Solar Arc upgrade, then polish cards/About/Case Studies, then lock everything with E2E verification.

### 7. Behaviour That Must Remain Unchanged
- Zero-FOUC theme persistence (`THEME_INIT_SCRIPT`), zero splash/preloader blocking first paint.
- All 22 routes prerendered as `○ (Static)` in `next build`.
- `npm audit --omit=dev` stays at **0 vulnerabilities**.
- `public/` stays `< 15 MB` with zero images `> 1.5 MB`.
- Full WCAG 2.2 AA compliance (0 `axe-core` violations across all 9 routes in both Light and Dark themes) and full `prefers-reduced-motion: reduce` respect.
- 1 link per project card (`#work article a` count === 8 in `"All"`), accessible WAI-ARIA tabs (`InteractiveCompare`, `CityLoopScreens`), and keyboard-accessible mobile drawer + `tallScroll` lightbox.

### 8. Design-System Rules That Must Be Preserved
- Keep **Newsreader** (`--font-display`), **Geist** (`--font-sans`), and **Geist Mono** (`--font-mono` tabular).
- Keep the gallery chalk (`#F7F7F4`) and obsidian (`#0B0C0F`) foundation and high-contrast accessible ink tokens (`--ink`, `--ink-secondary`, `--ink-muted`, `--accent`, `--selection-ink`)—enhance with **tactile surface depth, specular rim borders, subtle solar atmosphere, and physics-driven micro-interactions**, NOT neon cyberpunk clutter, loud gradients, or distracting WebGL gimmicks.
- **Restraint = luxury:** animations should be fast (`180–420ms`), crisp (`cubic-bezier(0.22, 1, 0.36, 1)` or tight damped springs with zero cartoonish wobble), and purposeful.

### 9. Edge Cases to Handle
- **Retina `2×`/`3×` Lightbox:** Verify non-`tallScroll` Lightbox scales images UP cleanly (`fill` + `object-contain` inside `w-[92vw] max-w-6xl h-[82vh]`) and `tallScroll` scrolls cleanly on both mouse wheel and keyboard `ArrowDown`/`PageDown`.
- **Tampere winter solstice (Dec 21) & summer solstice (Jun 21) Solar Arc:** On Dec 21, the curve barely peeks above the `0°` horizon line (`+5.06°`, all golden hour); on Jun 21, it barely dips below `0°` (`-5.0°`, blue twilight, never hits `-18°`). Ensure the SVG Y-axis scaling (`-45°` to `+55°` or symmetric `-55°` to `+55°`) keeps the dashed `0°` horizon line fixed and truthful across seasons!
- **Radial View Transition theme ripple:** Guard behind `typeof document.startViewTransition === "function"` and `!window.matchMedia("(prefers-reduced-motion: reduce)").matches`; fall back gracefully to instant theme switch on Firefox/older Safari.
- **CSP compatibility (`next.config.ts`):** Ensure any inline styles or SVG data-URIs used for subtle surface grain or `motion` transforms work cleanly under the existing `Content-Security-Policy` without console errors.
- **Click vs. hover on touch devices:** Cursor-following card spotlight must only activate on `(hover: hover) and (pointer: fine)` so touch devices don't get stuck with a frozen spotlight.

### 10. Required Tests
1. **Vitest unit tests (`tests/unit/portfolio.test.ts`):**
   - Existing 5 tests + new test verifying `TampereHorizon` elevation curve samples (`24` or `48` points) return valid finite degrees (`[-90, 90]`) across solstice/equinox dates.
2. **Playwright E2E tests (`tests/e2e/audit.spec.ts`):**
   - **Retina Lightbox check (`deviceScaleFactor: 2`):** Open Lightbox on `/projects/valo`, assert `img.naturalWidth > 0`, rendered width `>= 800px` (strictly larger than inline preview), `#main-content` has `inert`, `dialogCount === 1`, and zero `>= 400` network responses.
   - **`ChapterRail` anchor-click check:** On `/projects/talos`, click `"The QR handoff pivot"` and `"What broke & what stuck"`, wait for scroll settle, and assert each clicked link retains `aria-current="location"`.
   - **Winter-solstice & Summer-solstice `TampereHorizon` check:** Verify header theme toggle + solar arc scrub stay synced across both `"Daylight"` and `"Golden hour"` winter dates.
   - **Motion & Reduced-Motion check:** Test rapid filter switching (`All` → `Live software` → `Design systems` → `All`) and `InteractiveCompare` tab switching under both default and `reducedMotion: "reduce"`, plus zero `axe-core` WCAG 2.2 AA violations across all 9 routes in Light & Dark modes.

### 11. Objective Acceptance Criteria (Gate for V3 Approval)
- Zero regressions: `npm run lint`, `npm run typecheck`, `npm test` (zero warnings), `npm run build`, `npm run test:e2e`, and `npm audit --omit=dev` (0 vulnerabilities) all pass cleanly.
- All 6 engineering/QA findings (`PORT-V2-001`..`005`, `PORT-UX-004`) verified fixed in live headless browser.
- All 5 Creative Direction & Motion Craft upgrades (`PORT-DES-001`..`005`) visibly present, buttery smooth, cohesive, and unmistakably elevating the portfolio beyond a static template—while preserving instant paint, `public/ < 15 MB`, and 0 `axe-core` WCAG 2.2 AA violations.
