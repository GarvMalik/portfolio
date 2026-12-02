# Audit Report — V1 (Baseline)

---

## A. Audit Metadata

| Field | Value |
|---|---|
| **Audit Version** | V1 (Initial Baseline Audit) |
| **Date** | 2026-12-02 |
| **Repository** | `my-portfolio` (`origin: https://github.com/GarvMalik/portfolio.git`) |
| **Branch** | `main` (`main...origin/main`) |
| **Commit Hash** | `708514e3937e89e2c9c9e070f6da1724a5d95601` (`708514e`) |
| **Working Tree State** | Clean prior to report creation (only `audit-reports/AUDIT_V1.md` added by audit) |
| **Application Version** | `0.1.0` (`package.json`), Next.js `16.2.1` (Turbopack), React `19.2.4`, Tailwind CSS `^4` |
| **Audit Environment** | macOS (Darwin), Node.js `v25.8.1`, npm `11.11.0`, Google Chrome (headless via CDP) |
| **Tools Used** | Static source audit of all files in `src/` & root configs, `npm run lint`, `npx tsc --noEmit`, `npm run build`, `npm audit`, `curl` HTTP/header/HTML inspection against local `next start` (`http://127.0.0.1:3099`), `sips` image dimension inspection, custom WCAG 2.2 luminance/contrast calculator, headless Chrome CDP live rendering/DOM/interaction/screenshot audit at `1440×900`, `768×1024`, and `375×812` |
| **Testing Limitations** | 1. **Product scope note:** The audited workspace `/Users/primary/my-portfolio` is a static personal portfolio site (featuring case studies of Valo, Kajo, Talos Care, etc.), not the standalone Valo photography app. Accordingly, external weather/geolocation API proxy checks are N/A; astronomical/timezone auditing was applied to the interactive `TampereHorizon` component.<br>2. **Browser tool fallback:** The built-in AUIT `webview_browser` backend timed out (`BLOCKED / BROWSER_WEBVIEW_UNRESPONSIVE`). Live browser verification, interaction testing, DOM/computed-style capture, and screenshots were therefore executed via headless Google Chrome over Chrome DevTools Protocol (CDP) against the local production server (`http://127.0.0.1:3099`).<br>3. **No automated test suite:** The repository contains zero unit, integration, or Playwright/`axe-core` test suites (despite the portfolio's About section and case studies highlighting Playwright and `axe-core`).<br>4. **Live production host (`garvmalik.lol`):** Not probed or modified; deployment headers and hosting behavior were assessed from repository configuration and local `next start` output.<br>5. **Screen-reader speech testing:** VoiceOver/NVDA speech output was not manually recorded; accessibility findings are grounded in W3C ARIA/HTML specifications, live DOM/computed-style inspection, keyboard focus testing, and exact WCAG 2.2 contrast/target-size math. |

---

## B. Overall Assessment

**Overall Status: `Not ready`**

The portfolio's editorial direction (Newsreader + Geist typography, clean gallery spacing, calm copy, zero-loader first paint, static prerendering of all 22 routes) is strong in concept and visually restrained on initial desktop light-mode load. However, deep engineering, live browser, accessibility, security, and asset audits reveal **serious defects** that undermine both product quality and credibility—especially for a portfolio explicitly positioning its author around **WCAG 2.2 AA compliance, token-bound design systems, astronomical honesty, and front-end craft**.

- **Overall Product Condition:** Functional static Next.js 16 application with zero console errors or 5xx responses across all routes, but broken in key interactive states (dark-mode comparison tabs, filtered project cards, Kajo red-vision card, filter-bar scrollbars, and `TampereHorizon` state sync).
- **Core Functionality Status:** All 9 pages, 9 dynamic OG images, `/sitemap.xml`, `/robots.txt`, and 2 PDFs return `200 OK` (404 returns `404 Not Found`). Core interactive controls (`InteractiveCompare`, `TampereHorizon`, `ProjectShowcase` filters, `SiteHeader` mobile drawer, `LightboxTrigger`) have verified functional or accessibility defects.
- **Design Quality:** High editorial typography baseline, undermined by dark-mode breakage (`InteractiveCompare` pills invisible at 1.02:1), severely cropped screenshots (`KajoStage` Red Vision and filtered `Talos`), an unintended vertical scrollbar cutting through the desktop/mobile filter bar, and missing Tailwind v4 `@custom-variant dark` wiring.
- **Engineering Quality:** Clean App Router layout and concise components, but weakened by unconfigured Tailwind v4 dark-mode strategy, broken `ViewTransition` async handling, duplicated theme store code with broken cross-tab sync, unused `gsap` dependencies, stale `.next/dev/types` breaking `tsc --noEmit`, and zero automated tests.
- **Data Correctness:** `TampereHorizon` labels Tampere (`61.5° N`) as `"Polar night sky"`—an astronomical falsehood (Tampere is ~5° south of the Arctic Circle and never experiences polar night)—hardcodes static December-like hours regardless of season, misaligns visual color bands from phase labels by up to 30 minutes, and desynchronizes from the header theme button. `talos/opengraph-image.tsx` lists the wrong year (`2025` instead of `2026`).
- **Security Concerns:** `next@16.2.1` ships with **1 Critical and 4 High** production vulnerabilities (`npm audit --omit=dev`), including `next/og` RCE and Image Optimization DoS/SSRF. HTTP security headers (`CSP`, `X-Frame-Options`, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`) are completely absent and `X-Powered-By: Next.js` is exposed.
- **Accessibility:** Fails WCAG 2.2 Level AA in multiple concrete ways: unreachable Close button in mobile drawer focus trap, missing `role="dialog"`/`aria-modal` and background `inert`, broken WAI-ARIA `tablist` keyboard interaction, multiple text/UI contrast failures (1.00:1, 1.02:1, 2.54:1, 2.67:1, 3.20:1, 3.73:1, 4.31:1), 20 px slider height failing SC 2.5.8 (24 px min), invalid `<dd>`-before-`<dt>` HTML5 markup, skipped heading levels (`H1 → H3`), and non-keyboard-scrollable tall lightbox containers.
- **Deployment Readiness:** **Not ready.** In addition to unpatched Next.js vulnerabilities and missing security headers, `public/` contains **117.25 MB of dead/unreferenced files** (including three unused MP4s totaling 116 MB) plus active PNGs up to **65.7 megapixels / 11.1 MB** served raw through `<img src>` in the lightbox.

---

## C. Executive Findings Summary

| Priority | Count | Category |
|---|---:|---|
| **P0** | 0 | Critical |
| **P1** | 8 | High |
| **P2** | 11 | Medium |
| **P3** | 4 | Low |
| **Total** | **23** | |

### Top Blockers (Must Resolve Before Release)
1. **`PORT-SEC-001` (P1):** Unpatched Critical/High advisories in `next@16.2.1` (Image Optimization API & `next/og` RCE/DoS) — upgrade to `next@16.4.6+`.
2. **`PORT-A11Y-001` (P1):** `InteractiveCompare` light-canvas tabs are invisible (1.00:1 / 1.02:1 contrast) in dark mode on `/projects/valo`.
3. **`PORT-A11Y-002` (P1):** Mobile navigation drawer traps keyboard focus so the visible Close (`×`) button is unreachable via Tab and lacks dialog/modal semantics.
4. **`PORT-UX-001` & `PORT-UX-002` (P1):** Broken image framing in `KajoStage` Red Vision (desktop screenshot crammed into a mobile frame) and filtered `Talos Care` card (portrait phone cropped 70% inside a landscape frame).
5. **`PORT-UX-003` (P1):** Unintended vertical scrollbar overlaps `"Research & AI 4"` on desktop and clips the filter bar on mobile.
6. **`PORT-DATA-001` (P1):** `TampereHorizon` falsely claims Tampere (`61.5° N`) has `"Polar night sky"`, misaligns visual bands from phase thresholds by 30 minutes, and desynchronizes from the header theme toggle.
7. **`PORT-PERF-001` (P1):** 117.25 MB of dead assets in `public/` and raw 8–11 MB (up to 65.7 MP) PNGs served unoptimized inside `LightboxTrigger`.

---

## D. Detailed Findings

---

### `PORT-SEC-001`

- **Title:** Unpatched Critical and High vulnerabilities in production `next@16.2.1` and bundled runtime dependencies
- **Priority:** P1
- **Confidence:** High
- **Category:** Security
- **Affected files:**
  - `package.json` (lines 14, 24)
  - `package-lock.json`
- **Observed behaviour:** Running `npm audit --omit=dev` against the current lockfile reports **6 production vulnerabilities** (**1 Critical, 4 High, 1 Moderate**), and `npm audit` reports **21 total vulnerabilities** (**2 Critical, 9 High, 9 Moderate, 1 Low**). Notably, `next@16.2.1` is vulnerable to Critical/High advisories directly affecting APIs used by this repository: Image Optimization API DoS/SSRF/RCE (`GHSA-h64f-5h5j-jqjh`, `GHSA-cjq9-62q9-8jv4`, `GHSA-2xp9-vwfh-vxw4`), `next/og` `ImageResponse` RCE (`GHSA-vcvr-r3jv-pc5j`), RSC DoS (`GHSA-q4gf-8mx6-v5v3`), plus High advisories in transitive `sharp` (`GHSA-f88m-g3jw-g9cj`, `GHSA-rgj7-g3m4-5g8c`, `GHSA-wq5f-xc86-pv6w`) and `postcss`.
- **Expected behaviour:** Production dependencies must have zero known Critical or High vulnerabilities, especially in actively exposed endpoints (`/_next/image`, App Router RSC, and `next/og`).
- **Evidence:**
  - `npm audit --omit=dev --json` output: `PROD VULNS: {"info":0,"low":0,"moderate":1,"high":4,"critical":1,"total":6}`
  - Fix reported directly by npm advisory database: `{"name":"next","version":"16.4.6","isSemVerMajor":false}` (also resolves transitive `sharp` and `postcss` advisories).
  - Reference: https://github.com/advisories/GHSA-vcvr-r3jv-pc5j and https://github.com/advisories/GHSA-h64f-5h5j-jqjh
- **Reproduction steps:**
  1. Run `npm audit --omit=dev` in `/Users/primary/my-portfolio`.
  2. Observe Critical/High advisories on `next@16.2.1`, `sharp`, `postcss`, and `nanoid`.
- **Root cause:** `package.json` pins `next` and `eslint-config-next` to `16.2.1` (installed March 2026) and has not been updated to current patched 16.4.x releases.
- **Impact:** Live deployments expose `/_next/image` (actively used across the site) and RSC handlers to known DoS/SSRF/RCE vectors.
- **Recommended implementation:**
  1. Upgrade `next` and `eslint-config-next` to the latest patched `16.4.x` release (`>=16.4.6`), and run `npm audit fix` for non-breaking transitive updates (`nanoid`, `picomatch`, `source-map-js`, `zod`).
  2. Read `node_modules/next/dist/docs/` changelog/upgrade notes after upgrading and re-verify `npm run lint`, `npx tsc --noEmit`, and `npm run build`.
- **Acceptance criteria:**
  - `npm audit --omit=dev` reports 0 Critical and 0 High vulnerabilities.
  - `npm run build` and `npm run lint` pass cleanly on the upgraded version.
- **Regression tests:** Add `npm audit --omit=dev --audit-level=high` to CI/pre-release checks.

---

### `PORT-A11Y-001`

- **Title:** `InteractiveCompare` light-canvas tab pills become invisible (1.00:1–1.02:1 contrast) in dark mode
- **Priority:** P1
- **Confidence:** High
- **Category:** Accessibility / Design
- **Affected files:**
  - `src/components/InteractiveCompare.tsx` (lines 25–64)
- **Observed behaviour:** When the site is in dark mode (`[data-theme="dark"]`) and an `InteractiveCompare` slide has `darkCanvas: false` (e.g., `/projects/valo` slides `"Day timeline (Light)"`, `"Terrain light map"`, `"10-day outlook"`), the outer container background resolves to `var(--bg-alt)` = `#121419`, while the selected tab pill hardcodes `backgroundColor: "#111215"` (contrast **1.02:1** against `#121419`) and unselected tabs hardcode `backgroundColor: "rgba(17,18,21,0.07)"` (contrast **1.00:1** against `#121419`). The active pill boundary and unselected pill chips completely disappear into the dark container.
- **Expected behaviour:** Tab buttons must preserve clear visual differentiation (`>= 3:1` non-text UI contrast per WCAG 2.2 SC 1.4.11) and `>= 4.5:1` text contrast (SC 1.4.3) in both light and dark site themes regardless of `current.darkCanvas`.
- **Evidence:**
  - Live headless Chrome CDP capture on `/projects/valo` in dark mode (`cdp_report.json` lines 142–193):
    - `outerBg: "rgb(18, 20, 25)"` (`#121419`)
    - Selected tab `"Day timeline (Light)"`: `bg: "rgb(17, 18, 21)"` (`#111215`), `color: "rgb(247, 247, 244)"`
    - Unselected tabs: `bg: "rgba(17, 18, 21, 0.07)"`, `color: "rgb(166, 172, 184)"`
  - Visual proof in captured screenshot `04-valo-dark-interactive-compare.png`: active pill has no visible surface contrast against the container.
  - WCAG 2.2 SC 1.4.11 Non-text Contrast: https://www.w3.org/TR/WCAG22/#non-text-contrast
- **Reproduction steps:**
  1. Open `/` and toggle Dark mode via the header moon button.
  2. Navigate to `/projects/valo`.
  3. Inspect the tab strip above the Valo desktop screenshot while `"Day timeline (Light)"` is selected.
- **Root cause:** `InteractiveCompare.tsx` branches tab styling solely on `current.darkCanvas` (assuming `darkCanvas: false` implies a light page background), while setting the outer container to theme-adaptive `var(--bg-alt)`. In `[data-theme="dark"]`, `var(--bg-alt)` turns dark (`#121419`), colliding with hardcoded dark `#111215` light-mode pill fills.
- **Impact:** Dark-mode visitors on flagship case study `/projects/valo` cannot visually distinguish the selected tab pill or recognize the remaining tabs as interactive buttons.
- **Recommended implementation:**
  - Replace hardcoded `#111215` / `#F7F7F4` / `rgba(17,18,21,0.07)` on non-`darkCanvas` slides with semantic CSS tokens that adapt automatically to `[data-theme="dark"]`:
    - Selected: `backgroundColor: "var(--ink)"`, `color: "var(--bg)"` (gives `#111215`/`#F7F7F4` in light mode and `#F3F4F6`/`#0B0C0F` in dark mode — >16:1 text contrast and >14:1 pill-to-surface contrast in both themes).
    - Unselected: `backgroundColor: "var(--surface)"` (with `border: 1px solid var(--border-strong)`) and `color: "var(--ink-secondary)"`.
  - Keep explicit dark-surface colors only when `current.darkCanvas === true` (where the container itself is fixed `#090C12`).
- **Acceptance criteria:**
  - In both `[data-theme="light"]` and `[data-theme="dark"]`, on both `darkCanvas: false` and `darkCanvas: true` slides, selected tab pill vs container contrast is `>= 3:1` and tab label text vs tab background contrast is `>= 4.5:1`.
- **Regression tests:** Playwright + `axe-core` test visiting `/projects/valo` and `/projects/kajo` in both light and dark themes, verifying computed contrast of active/inactive tabs on all slides.

---

### `PORT-A11Y-002`

- **Title:** Mobile navigation drawer traps keyboard focus away from its Close button and lacks dialog/modal ARIA semantics
- **Priority:** P1
- **Confidence:** High
- **Category:** Accessibility
- **Affected files:**
  - `src/components/SiteHeader.tsx` (lines 44–83, 106–109, 203–240)
- **Observed behaviour:**
  1. When the mobile menu opens (`375×812`), `SiteHeader.tsx` activates a keyboard focus trap scoped to `drawerRef` (`#mobile-nav-drawer`, `z-40`). However, the Close button (`aria-label="Close menu"`) remains inside `<header>` (`z-50`), which is **outside** `drawerRef`. Keyboard/switch users cycling `Tab` / `Shift+Tab` loop exclusively through drawer links (`Work → ... → Behance → Work`) and can **never** reach the visible Close button.
  2. `#mobile-nav-drawer` has neither `role="dialog"` nor `aria-modal="true"` nor `aria-label`.
  3. While the drawer is open, `<main id="main-content">` and `<footer>` are not marked `inert` / `aria-hidden="true"`, allowing screen-reader browse-mode cursors to escape behind the full-screen overlay.
- **Expected behaviour:** A modal navigation drawer that traps keyboard focus must expose `role="dialog"`, `aria-modal="true"`, and an accessible name, include a reachable Close control inside the focus-trapped subtree (or trap across header toggle + drawer), and make background landmarks inert while open.
- **Evidence:**
  - Live headless Chrome CDP test at `375×812` (`cdp_report.json` lines 472–505):
    - `drawerAttrs`: `{ role: null, ariaModal: null, mainInert: false, mainAriaHidden: null }`
    - `closeBtnReachable: false` across 18 consecutive `Tab` presses (looped back to `"Work"` after `"Behance"` without ever focusing `"Close menu"`).
  - Reference: WAI-ARIA APG Dialog (Modal) Pattern — https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/ and WCAG 2.2 SC 2.1.2 / 4.1.2.
- **Reproduction steps:**
  1. Resize viewport to `375×812` on `/`.
  2. Activate `"Open menu"` button.
  3. Press `Tab` repeatedly through all drawer items.
  4. Observe that focus wraps from `"Behance"` back to `"Work"` and never reaches `"Close menu"`.
- **Root cause:** The toggle button lives in `<header>` (`z-50`), while the focus trap (`drawerRef`) only queries focusables inside `#mobile-nav-drawer` (`z-40`).
- **Impact:** Keyboard-only and switch-device users on mobile/narrow viewports cannot activate the visible Close (`×`) button without knowing to press `Escape`, and screen-reader users are not informed they entered a modal dialog and can navigate hidden background content.
- **Recommended implementation:**
  1. Add `role="dialog"`, `aria-modal="true"`, and `aria-label="Site navigation"` to `#mobile-nav-drawer` when `menuOpen` is true (or render it conditionally/portaled on `z-[60]` with its own internal Close button at the top right, so the Close button is inside `drawerRef` and first/last in Tab order).
  2. Apply `inert` to `<main>` and `<footer>` (or use a native `<dialog>` element with `.showModal()`) while `menuOpen` is true, and ensure focus explicitly returns to a `ref` on the `"Open menu"` button on close (do not rely on `document.activeElement`, which is `document.body` after mouse clicks in Safari/macOS).
- **Acceptance criteria:**
  - `#mobile-nav-drawer` exposes `role="dialog"`, `aria-modal="true"`, and an accessible label when open.
  - Pressing `Tab` inside the open drawer reaches a `"Close menu"` button.
  - Closing via `Escape` or `"Close menu"` reliably returns focus to the `"Open menu"` button across Chrome and Safari.
  - Background `<main>` and `<footer>` are inert while open.
- **Regression tests:** Playwright mobile (`375×812`) keyboard test verifying dialog role, Tab reachability of Close button, Escape dismissal, and focus restoration to the hamburger trigger.

---

### `PORT-UX-001`

- **Title:** `KajoStage` "Red vision" mode puts a desktop landscape screenshot inside a narrow mobile phone frame, clipping ~66% of the UI
- **Priority:** P1
- **Confidence:** High
- **Category:** Design / UX
- **Affected files:**
  - `src/components/ProjectShowcase.tsx` (lines 225–235)
- **Observed behaviour:** On the home page, clicking `"Red vision"` inside the flagship `KajoStage` tile switches the right-hand mobile phone mockup from `/kajo/weather-night-mobile.jpg` (`585×1266`, aspect `0.46`) to `/kajo/tonight-nightvision-desktop.jpg` (`1280×860`, aspect `1.49`), constrained inside a `185×365` portrait phone frame (`object-cover object-top`). This slices off the left and right thirds of the desktop interface—visibly cutting the headline mid-word to **`"le tonight / k the view over Rovaniemi"`**—and duplicates the same "Tonight" screen already shown in the left phone while keeping the misleading alt text `"Kajo multi-model cloud forecast view"`.
- **Expected behaviour:** Both frames in `KajoStage` must display portrait mobile screenshots matching their container aspect ratio (`~9:19.5`) and accurate, state-dependent `alt` text.
- **Evidence:**
  - Source: `ProjectShowcase.tsx` lines 225–235 hardcode `redVision ? "/kajo/tonight-nightvision-desktop.jpg" : "/kajo/weather-night-mobile.jpg"` with `width={390} height={844}` and static `alt="Kajo multi-model cloud forecast view"`.
  - Live Chrome measurement (`cdp_report.json` lines 102–108): `natural: "414x278"` (`natRatio: 1.49`) rendered in `185x365` (`renRatio: 0.51`).
  - Visual proof in screenshot `02-desktop-kajo-redvision.png`: right phone literally reads `"le tonight"` and `"k the view over Rovaniemi"`.
- **Reproduction steps:**
  1. Open `/` on desktop (`1440×900`).
  2. Click the `"Red vision"` button in the top-left of the Kajo hero card.
  3. Inspect the right-hand phone mockup inside the Kajo card.
- **Root cause:** No red-vision mobile weather screenshot (`weather-nightvision-mobile.jpg`) exists in `public/kajo/`, so the desktop red-vision Tonight screenshot was substituted into a portrait phone slot without adapting the layout or asset.
- **Impact:** Directly damages first-impression visual craft on the #2 above-the-fold flagship card on the homepage, right where recruiters evaluate interface polish.
- **Recommended implementation:**
  - **Preferred:** Export and add a genuine portrait mobile red-vision secondary screen (e.g., `/kajo/weather-nightvision-mobile.jpg` or `/kajo/forecast-nightvision-mobile.jpg` at `585×1266`) and update `alt` dynamically based on `redVision`.
  - **Alternative if no second red-vision mobile asset is available:** Switch the `KajoStage` layout in Red Vision mode to display a single framed desktop/mobile pair appropriate to the image aspect ratios (or show `/kajo/tonight-nightvision-desktop.jpg` in a desktop viewport frame mirroring `ValoStage` instead of cramming it into a vertical phone bezel).
- **Acceptance criteria:**
  - Every image inside `KajoStage` (in both Night and Red Vision modes) has `Math.abs(natRatio - renRatio) / natRatio <= 0.15` (no severe aspect-ratio clipping).
  - No headline text inside the mockup is clipped mid-word horizontally.
  - `alt` attributes accurately describe the rendered screen in both modes.
- **Regression tests:** Playwright test toggling `"Red vision"` on `/` and asserting natural-to-rendered aspect ratio parity for all visible images inside `KajoStage`.

---

### `PORT-UX-002`

- **Title:** Filtered project grid severely crops Talos Care portrait mobile screenshot into a landscape tile and renders a nearly invisible arrow over Valo's light UI
- **Priority:** P1
- **Confidence:** High
- **Category:** Design / UX
- **Affected files:**
  - `src/components/ProjectShowcase.tsx` (lines 461–483, 581–591)
- **Observed behaviour:**
  1. When filtering Work by `"Live software"` or `"Research & AI"`, `ProjectShowcase` switches from the bespoke stages to `StandardProjectTile` with `aspect="aspect-[16/10.5]"`. For `talos`, line 474 renders `/talos/voice-listening.png` (`658×1434`, portrait aspect `0.46`) with `width={900} height={620}` and `object-cover object-top` into a `564×356` landscape box (aspect `1.58`). The bottom **~70%** of the mobile screen (including the voice orb!) is cut off, leaving giant zoomed chat text truncated mid-sentence (`"Thanks for sharing. How long have you been experiencing this decrease in"`).
  2. In the same filtered grid, Valo's light desktop screenshot (`/valo/day-light-desktop.jpg`) uses `<CornerArrow lightOnDark />` (`rgba(255,255,255,0.14)` fill, `#FFFFFF` glyph) floating directly over Valo's pale paper top-right navigation bar (`#F7F6F2`), making the arrow barely visible and overlapping the `"Settings"` label.
- **Expected behaviour:** Filtered cards for `valo`, `kajo`, and `talos` must preserve proper device framing and aspect ratios (e.g., showing Talos's multi-phone row inside a dark stage, as in `TalosFullStage`, or a centered phone frame) and ensure `CornerArrow` maintains clear contrast over light screenshots.
- **Evidence:**
  - Live Chrome measurement (`cdp_report.json` lines 128–134): Talos image `natRatio: 0.46` forced into `renRatio: 1.58`.
  - Visual proof in screenshot `03-desktop-filter-live-software.png`: Talos card shows only zoomed cropped text; Valo card's top-right white `↗` arrow washes out over Valo's light `"Settings"` header.
- **Reproduction steps:**
  1. Open `/` on desktop.
  2. Click `"Live software"` (or `"Research & AI"`) in the Work filter bar.
  3. Inspect the Valo and Talos Care cards.
- **Root cause:** Lines 461–483 were written as a hasty fallback block treating `valo`, `kajo`, and `talos` identically as full-bleed landscape images, ignoring that `/talos/voice-listening.png` is a tall portrait mobile capture and `/valo/day-light-desktop.jpg` has a bright top-right corner.
- **Impact:** Any recruiter using the `"Live software"` or `"Research & AI"` filters immediately sees a broken, awkwardly zoomed Talos card and a washed-out control on Valo.
- **Recommended implementation:**
  - Give `talos` its own dedicated `StandardProjectTile` branch matching the visual language of `mytown`/`cityloop`: dark `#0B130D` stage with 2–3 portrait phone frames (`home.png`, `voice-listening.png`, `chat-summary.png`) aligned to the bottom (`items-end`) with `object-contain` or portrait `aspect-[9/19.5]` frames.
  - For `valo` in `StandardProjectTile`, either give the dark stage top padding (`pt-11 px-5 pb-0`) so `CornerArrow` sits on the dark stage bezel rather than over the bright screenshot, or pass `lightOnDark={false}` (`rgba(17,18,21,0.88)`).
- **Acceptance criteria:**
  - Filtering by `"Live software"`, `"Design systems"`, or `"Research & AI"` renders all matching project previews without aspect-ratio distortion (`natRatio` within 15% of container ratio) or mid-sentence clipping.
  - `CornerArrow` has `>= 3:1` contrast against its immediate background on every card.
- **Regression tests:** Playwright test clicking every filter button and verifying image aspect ratios and non-overlapping framing across all filtered cards.

---

### `PORT-UX-003`

- **Title:** Work filter bar renders an unintended vertical scrollbar overlapping `"Research & AI 4"` on desktop and clips items on mobile
- **Priority:** P1
- **Confidence:** High
- **Category:** Design / Layout
- **Affected files:**
  - `src/components/ProjectShowcase.tsx` (lines 519–546)
- **Observed behaviour:** On macOS/Chrome desktop (`1440×900`), a visible vertical scrollbar appears at the right edge of the `"Work"` filter bar directly on top of the `"4"` superscript in `"Research & AI 4"`. On mobile (`375×812`), both a vertical scrollbar and a horizontal scrollbar appear inside the filter bar, visibly truncating `"Research & AI 4"` at `"Research &"` with ugly native scrollbar chrome overlapping the baseline border.
- **Expected behaviour:** On desktop, all four filter buttons fit comfortably with zero scrollbars. On mobile, horizontal scrolling (or clean wrapping) must never spawn a vertical scrollbar or clip superscripts/active bottom borders.
- **Evidence:**
  - Source: `ProjectShowcase.tsx` line 522 sets `overflow-x-auto whitespace-nowrap` on the filter container, while buttons inside use `-mb-px` (`margin-bottom: -1px`) and `<sup>` (`vertical-align: super`, extending above the line box). Per the CSS Overflow Module Level 3 specification, setting `overflow-x: auto` when `overflow-y` is `visible` forces `overflow-y` to compute to `auto`, triggering a vertical scrollbar whenever child ink/margin exceeds the container box by even `1px`.
  - Visual proof in screenshots `01-desktop-home-light.png` (vertical scrollbar covering `"4"` in `"Research & AI 4"`) and `05-mobile-home-light.png` (dual scrollbars clipping `"Research & AI 4"`).
  - Reference: https://www.w3.org/TR/css-overflow-3/#overflow-control
- **Reproduction steps:**
  1. Open `/` in Chrome on macOS (or with scrollbars visible) at `1440×900` and `375×812`.
  2. Look at the right edge of the `"All 8 / Live software 3 / Design systems 5 / Research & AI 4"` bar.
- **Root cause:** `overflow-x-auto` combined with `-mb-px` and default `<sup>` baseline shift triggers implicit `overflow-y: auto` overflow.
- **Impact:** Immediate visual blemish right above the fold on the homepage across both desktop and mobile viewports.
- **Recommended implementation:**
  1. Replace `<sup>` vertical overflow with `align-baseline` / flex-aligned inline count (`<span className="ml-1 font-tabular text-[11px] leading-none">`) or add `pt-1` and remove `-mb-px` (place the active indicator as an `::after` / bottom `<span>` inside the button).
  2. Allow `flex-wrap` on narrow mobile widths (the 4 concise labels easily wrap onto 2 tidy rows at 375 px without any scrollbar at all) OR set `overflow-y-hidden` with sufficient top/bottom padding and hidden scrollbar utility only on `< sm`.
- **Acceptance criteria:**
  - `filterGroup.scrollHeight <= filterGroup.clientHeight` on desktop (`1440×900`), tablet (`768×1024`), and mobile (`375×812`) — zero vertical scrollbar.
  - All 4 filter labels and their counts are fully visible and unclipped on `375×812` and `1440×900`.
- **Regression tests:** Playwright test asserting `scrollHeight === clientHeight` on `[aria-label="Filter work"]` at `1440×900` and `375×812`.

---

### `PORT-DATA-001`

- **Title:** `TampereHorizon` displays astronomically false `"Polar night sky"` for 61.5° N, misaligns visual bands from labels by 30 minutes, and desynchronizes from the header theme toggle
- **Priority:** P1
- **Confidence:** High
- **Category:** Data Accuracy / UX
- **Affected files:**
  - `src/components/TampereHorizon.tsx` (lines 7–17, 36–80)
  - `README.md` (line 14)
- **Observed behaviour:** Four compounding defects in the interactive Tampere solar horizon widget:
  1. **Astronomical / geographical falsehood:** `describeHour()` (line 55) labels `17:25–07:11` as **`"Polar night sky"`** (and `README.md` line 14 calls dark mode `"polar night mode"`). Tampere is located at **61.5° N** (~5° / 560 km south of the Arctic Circle at **66.56° N**). Polar night *never* occurs in Tampere; even on the winter solstice (Dec 21), Tampere receives ~5h 17m of daylight (sunrise ~09:42 EET, sunset ~14:59 EET).
  2. **Visual band vs. label mismatch (up to 30 min error):** `SKY_BANDS` flex weights `[32, 8, 7, 9, 28, 9, 7, 8, 32]` (sum `140`) map to:
     - `golden-am`: `8.06h–9.60h` vs `describeHour`: `8.40h–9.60h` (20 min off)
     - `day`: `9.60h–14.40h` vs `describeHour`: `9.60h–14.90h` (**30 min off!**)
     - `golden-pm`: `14.40h–15.94h` vs `describeHour`: `14.90h–16.10h`
     - `blue-pm`: `15.94h–17.14h` vs `describeHour`: `16.10h–17.40h`
     Dragging the sun dot into the amber afternoon band at `14:31` still reports `"14:31 · Daylight"`.
  3. **Hardcoded winter-only schedule:** Thresholds are static constants approximating early December rather than calculating real Tampere solar elevation for the current date (or labeling the widget as a winter-solstice diagram). In June in Tampere, sunrise is ~03:42 EEST and sunset is ~23:12 EEST with zero astronomical night.
  4. **Theme-toggle state desynchronization:** After dragging the slider once (`customHour !== null`), clicking the `SiteHeader` theme toggle flips `document.documentElement.dataset.theme`, yet `activeHour = customHour ?? ...` retains the stale `customHour`. The widget then displays an amber sun dot parked on the black night band reading **`"21:07 · Polar night sky"`** while the entire site is in bright daylight mode (or vice versa).
- **Expected behaviour:**
  - Phase names must be astronomically accurate for Tampere (`61.5° N`): e.g., `"Night"` / `"Astronomical night"` / `"Nautical twilight"` / `"Blue hour"` / `"Golden hour"` / `"Daylight"` (never `"Polar night"`).
  - Visual band widths must be computed from the exact same phase boundaries used by `describeHour()` so indicator position and label always match to the minute.
  - Solar phases should either be calculated dynamically for today's date in `Europe/Helsinki` at `61.4978° N, 23.7610° E` (using standard NOAA solar elevation equations, cleanly handling June's continuous civil/nautical twilight where no astronomical night occurs!) OR explicitly labelled with the reference date (e.g., `"Dec solstice"`).
  - External theme changes (from `SiteHeader`) must reconcile `customHour` so the slider never shows a night hour in light mode or a daylight hour in dark mode.
- **Evidence:**
  - Live headless Chrome CDP test (`cdp_report.json` lines 72–91):
    - Click at 60.5% (`~14:31`, inside amber visual band `14.40h–15.94h`): `label: "14:31, Daylight", theme: "light"`.
    - Click at 88% (`~21:07`): `label: "21:07, Polar night sky", theme: "dark"`.
    - Click `SiteHeader` theme toggle: `theme: "light"`, while slider STILL shows `label: "21:07, Polar night sky"` (visually proven in `02-desktop-kajo-redvision.png`, top-right).
  - Astronomical reference (NOAA Solar Calculator / Finnish Meteorological Institute): Arctic Circle is `66°33′49″ N`; Tampere `61°29′53″ N, 23°45′39″ E` has ~5h 17m daylight on Dec 21 and ~19h 30m on Jun 21.
- **Reproduction steps:**
  1. Open `/` and drag `TampereHorizon` to ~60.5% (amber afternoon band) — observe `"14:31 · Daylight"`.
  2. Drag to ~88% — observe `"21:07 · Polar night sky"` and dark mode.
  3. Click the sun button in the header — observe light mode with an amber sun icon stuck at `"21:07 · Polar night sky"`.
- **Root cause:** Arbitrary visual flex weights (`SKY_BANDS`) were authored independently of hardcoded `describeHour()` thresholds; local `customHour` state never resets when the external theme store changes; and `"Polar night"` was used colloquially without checking Tampere's latitude against the Arctic Circle.
- **Impact:** Undermines domain credibility on a portfolio whose #1 and #2 flagship projects (`Valo` and `Kajo`) specifically boast about astronomical precision and Nordic latitude testing, and leaves a visibly broken widget whenever a user uses both theme controls.
- **Recommended implementation:**
  1. Derive `SKY_BANDS` and `describeHour()` from a **single source of truth** (a lightweight NOAA solar elevation helper for `(61.4978, 23.7610)` in `Europe/Helsinki` for the current date, sampling solar elevation every 5–10 minutes to build contiguous phase bands: Daylight `> 6°`, Golden hour `0° to 6°`, Blue/Civil twilight `-6° to 0°`, Nautical/Astronomical twilight `-18° to -6°`, Night `< -18°`—avoiding hydration mismatch by initializing with a deterministic default or `useSyncExternalStore`/client mount update).
  2. Rename `"Polar night sky"` to `"Night"` (or `"Deep twilight"` in summer when the sun stays above `-18°`!).
  3. Whenever `theme` changes externally (via a shared theme store or checking whether `describeHour(customHour).isDay !== (theme === "light")`), reset `customHour` to `null` (or snap to solar noon / midnight) so slider time and page theme can never contradict each other.
- **Acceptance criteria:**
  - Never displays `"Polar night"` for Tampere (`61.5° N`).
  - Visual band boundaries match `describeHour()` phase transitions at every percentage `0%–100%` within `<= 2` minutes.
  - Toggling the header theme button after dragging `TampereHorizon` always updates the slider position and label to match the active theme.
  - Summer solstice (Jun 21) and winter solstice (Dec 21) calculations match NOAA solar times for Tampere within ±5 minutes and handle missing astronomical night in summer without `NaN` or crashes.
- **Regression tests:** Unit tests for the Tampere solar phase model (Jun 21, Dec 21, Mar 20, DST transition dates in `Europe/Helsinki`) + Playwright test dragging slider then toggling header theme button.

---

### `PORT-PERF-001`

- **Title:** 117.25 MB of unused assets in `public/` and raw 8–11 MB (up to 65.7 MP) PNGs served unoptimized inside `LightboxTrigger`
- **Priority:** P1
- **Confidence:** High
- **Category:** Performance / Deployment
- **Affected files:**
  - `public/` (unused: `cityloop-bg.mp4` 45 MB, `mytown-bg.mp4` 42 MB, `playpal-bg.mp4` 29 MB, `og-image.png` 461 KB, `file.svg`, `globe.svg`, `next.svg`, `vercel.svg`, `window.svg`, `mytown-logo.png`, `playpal-logo.png`, `noise.png`, plus 6 unused `valo/` & `kajo/` screenshots)
  - `public/` (active oversized PNGs: `dining.png` 11.1 MB / `1648×10048`, `event.png` 10.1 MB / `1648×10540`, `home-moodcast.png` 8.4 MB / `1648×9440`, `home-screen.png` 6.5 MB / `5848×4792`, `movies.png` 4.6 MB / `1648×6888`, `home.png` 3.5 MB / `3816×7592`, `events.png` 3.0 MB / `5104×4492`, `create-game.png` 2.6 MB / `5848×3936`, `support-hub.png` 2.1 MB / `5096×5668`, `Colors.png` 1.8 MB / `5760×6948`, `Button_System.png` 1.2 MB / `9656×6804`, `Form_Controls.png` 740 KB / `10956×4208`)
  - `src/components/Lightbox.tsx` (lines 108, 112–117)
- **Observed behaviour:**
  1. `public/` contains **117.25 MB** of unreferenced files committed to Git and bundled into every production deployment (3 unused videos alone are 116 MB).
  2. Active PNG screenshots exported from Figma at 4x–8x resolution are up to **65.7 megapixels** (`Button_System.png`: `9656×6804`, `Form_Controls.png`: `10956×4208`, `Colors.png`: `5760×6948`) and up to **11.1 MB** (`dining.png`).
  3. `LightboxTrigger` (`Lightbox.tsx` lines 108, 112) uses raw `<img src={src}>`, completely bypassing Next.js Image Optimization. Clicking any CityLoop, MyTown, or PlayPal screenshot in the lightbox downloads the raw **2–11 MB PNG** and forces the browser to decode up to **~260 MB of uncompressed RGBA pixels** (`9656 × 6804 × 4 bytes`), risking severe jank or tab crashes on iOS Safari.
- **Expected behaviour:** `public/` should contain only actively referenced, appropriately sized, compressed assets (WebP/AVIF or optimized JPEG/PNG at realistic max widths, e.g., `<= 2000–2400px` wide for desktop/diagram exports, `<= 900px` wide for tall mobile scrolls), and `LightboxTrigger` should serve optimized images rather than raw multi-megabyte exports.
- **Evidence:**
  - Asset reference scan: `UNUSED: 19 files, TOTAL UNUSED MB: 117.25` (including `cityloop-bg.mp4`, `mytown-bg.mp4`, `playpal-bg.mp4`).
  - `sips` dimension audit confirmed `Button_System.png` = `9656×6804` (65.7 MP), `Form_Controls.png` = `10956×4208` (46.1 MP), `dining.png` = `1648×10048` (11.08 MB).
  - Live Chrome CDP check (`cdp_report.json` lines 448–453): opening CityLoop Moodcast lightbox loaded raw `imgSrc: "/home-moodcast.png"` at `imgNatural: "1648x9440"` (8.35 MB raw PNG).
- **Reproduction steps:**
  1. Run `ls -lh public/` to observe the 45 MB / 42 MB / 29 MB unused `.mp4` files and 8–11 MB PNGs.
  2. Open `/projects/cityloop`, click any of the four thumbnail cards at the bottom, and inspect the Network tab — observe an unoptimized 4.6–11.1 MB PNG download.
- **Root cause:** Legacy background videos and template SVGs from the pre-redesign site were never deleted, high-DPI Figma exports were committed unresized, and `LightboxTrigger` opted out of `next/image` with `eslint-disable-next-line @next/next/no-img-element`.
- **Impact:** Bloated Git clone & deployment uploads (+117 MB), excessive bandwidth cost, slow lightbox image loads (several seconds on 4G), serverless `/_next/image` memory spikes decoding 65 MP PNGs on cold cache, and mobile browser memory pressure.
- **Recommended implementation:**
  1. Remove all 19 unreferenced assets from `public/` (keeping `/robots.txt` of course; note the 117.25 MB figure excludes `robots.txt` which is 67 bytes, though `robots.txt` is served by browsers/crawlers, not imported in `src/`). Specifically delete the 3 `.mp4` videos, `file.svg`, `globe.svg`, `next.svg`, `vercel.svg`, `window.svg`, `og-image.png`, `mytown-logo.png`, `playpal-logo.png`, `noise.png`, and any genuinely unused `valo/`/`kajo/` screenshots (unless kept for `PORT-UX-001` or future slides).
  2. Downscale and recompress the 12 oversized PNGs to sensible display dimensions (e.g., max `2400px` width for `Button_System`, `Form_Controls`, `Colors`, `home-screen`, `create-game`, `events`, `support-hub`, `home`; max `880px` width WebP/optimized PNG for the 4 tall CityLoop scrolls — reducing 11.1 MB `dining.png` to ~350–600 KB with zero visible quality loss).
  3. Update `LightboxTrigger` to use `next/image` (or `getImageProps` / optimized responsive `srcSet`) so lightboxes also benefit from modern format negotiation.
- **Acceptance criteria:**
  - Total `public/` directory size drops from ~170 MB to `< 15 MB`.
  - No single image in `public/` exceeds `2 MB` or `20 megapixels`.
  - Opening any lightbox transfers `< 1 MB` over the network.
- **Regression tests:** Add a lightweight build/CI asset-budget check script failing if any image in `public/` exceeds `1.5 MB` or if unreferenced media files exist.

---

### `PORT-FE-001`

- **Title:** Tailwind CSS v4 `dark:` variant is not bound to `[data-theme="dark"]`, breaking 12+ dark-mode styles; first-visit theme ignores `prefers-color-scheme`; cross-tab sync is broken
- **Priority:** P2
- **Confidence:** High
- **Category:** Frontend / Design System
- **Affected files:**
  - `src/app/globals.css` (lines 1–47)
  - `src/app/layout.tsx` (lines 77–90)
  - `src/components/SiteHeader.tsx` (lines 13–24, 168)
  - `src/components/TampereHorizon.tsx` (lines 19–30)
  - `src/components/InteractiveCompare.tsx` (line 73)
  - `src/components/CityLoopScreens.tsx` (line 119)
  - `src/app/projects/valo/page.tsx` (lines 244, 362)
  - `src/app/projects/kajo/page.tsx` (lines 229, 322)
  - `src/app/projects/mytown/page.tsx` (lines 216, 248, 270, 291)
  - `src/app/projects/playpal/page.tsx` (line 203)
- **Observed behaviour:**
  1. `globals.css` uses `@import "tailwindcss";` (Tailwind CSS v4) and drives theming via `[data-theme="dark"]`, but omits `@custom-variant dark (&:where([data-theme=dark], [data-theme=dark] *));`. By default in Tailwind v4, `dark:` compiles to `@media (prefers-color-scheme: dark)`. Thus, every `dark:hover:bg-white/10`, `dark:border-white/10`, and `dark:border-white/15` across 7 files ignores the user's in-app theme toggle and fires solely on OS preference—producing invisible dark borders on dark backgrounds (light OS + dark site) or light borders on light backgrounds (dark OS + light site).
  2. `THEME_INIT_SCRIPT` in `layout.tsx` unconditionally sets `data-theme="light"` when `localStorage` has no `gm-theme` key, ignoring `window.matchMedia('(prefers-color-scheme: dark)')` (if intentional, document it explicitly; otherwise respect OS preference on first visit).
  3. Both `SiteHeader.tsx` and `TampereHorizon.tsx` register `window.addEventListener("storage", cb)` to sync theme across browser tabs, but `getClientTheme()` reads `document.documentElement.dataset.theme`, which the `"storage"` event never updates! So changing theme in Tab A never updates Tab B.
- **Expected behaviour:**
  - Tailwind `dark:` utilities must follow `[data-theme="dark"]`.
  - Cross-tab `"storage"` events for `e.key === "gm-theme"` must update `document.documentElement.dataset.theme` before notifying subscribers.
- **Evidence:**
  - `src/app/globals.css` contains zero `@custom-variant dark` declarations.
  - Official Tailwind CSS v4 docs ("Toggling dark mode manually"): https://tailwindcss.com/docs/dark-mode#using-a-data-attribute
  - `SiteHeader.tsx` lines 13–24: `storage` event triggers `onStoreChange`, which calls `getClientThemeSnapshot()` reading `document.documentElement.dataset.theme` (never mutated on `storage`).
- **Reproduction steps:**
  1. Set OS appearance to Light mode, open the site, switch site to Dark mode.
  2. Hover the header theme toggle (`hover:bg-black/5 dark:hover:bg-white/10`) and inspect borders on `/projects/valo` mobile screens (`border-black/10 dark:border-white/15`). Observe light-mode `border-black/10` and `hover:bg-black/5` are still applied in dark mode.
  3. Open two tabs of `/` and toggle theme in Tab 1; Tab 2 remains unchanged.
- **Root cause:** Tailwind v4 requires an explicit `@custom-variant dark` directive for attribute-based dark mode, and the storage listener omitted syncing `dataset.theme` from `e.newValue`.
- **Impact:** Visual border/hover polish silently breaks whenever OS theme and site theme diverge, and cross-tab sync is dead code.
- **Recommended implementation:**
  1. Add `@custom-variant dark (&:where([data-theme=dark], [data-theme=dark] *));` right after `@import "tailwindcss";` in `src/app/globals.css`.
  2. Extract a single `src/lib/theme.ts` module exposing `useTheme()`, `setTheme()`, and a `storage` listener that syncs `document.documentElement.dataset.theme = e.newValue` when `e.key === "gm-theme"`.
- **Acceptance criteria:**
  - With OS in Light mode and site in Dark mode, `dark:border-white/15` and `dark:hover:bg-white/10` are active in computed styles.
  - Toggling theme in one tab immediately updates `data-theme` and UI in a second open tab.
- **Regression tests:** Playwright test emulating `colorScheme: 'light'`, switching site to `data-theme="dark"`, and verifying computed `border-color` uses the `dark:` value.

---

### `PORT-A11Y-003`

- **Title:** Multiple verified WCAG 2.2 Level AA contrast (SC 1.4.3) and target-size (SC 2.5.8) violations
- **Priority:** P2
- **Confidence:** High
- **Category:** Accessibility
- **Affected files:**
  - `src/components/TampereHorizon.tsx` (lines 101–132)
  - `src/components/CityLoopScreens.tsx` (lines 71–76)
  - `src/components/ProjectShowcase.tsx` (lines 539–542)
  - `src/app/globals.css` (lines 13, 19, 22, 42, 93–96)
- **Observed behaviour:** Mathematical WCAG 2.2 contrast calculations and live browser bounding-box measurements confirmed five distinct AA failures:
  1. **`TampereHorizon` slider target height (`20px`):** `className="relative h-5 ..."` renders at `387×20px` — below the **24×24 CSS px** minimum required by **WCAG 2.2 SC 2.5.8 Target Size (Minimum)**. Also lacks WAI-ARIA slider keys `Home`, `End`, `PageUp`, `PageDown`, and `onPointerCancel` pointer-capture cleanup.
  2. **`CityLoopScreens` selected tab (`3.73:1`):** White `#FFFFFF` text (`12px`, `font-medium`) on `#D95F30` terracotta background = **3.73:1** — fails **SC 1.4.3** (`>= 4.5:1` for normal text).
  3. **`ProjectShowcase` inactive filter count superscripts (`2.67:1` light / `3.20:1` dark):** `<sup className="ml-1 font-tabular text-[11px] opacity-70">` inside buttons colored `var(--ink-muted)` blends `#6B707B` at 70% opacity on `#F7F7F4` (**2.67:1**) and `#808796` at 70% opacity on `#0B0C0F` (**3.20:1**) — fails **SC 1.4.3**.
  4. **Dark mode text selection (`2.54:1`):** `globals.css` line 93–96 sets `::selection { background-color: var(--accent); color: #ffffff; }`. In dark mode `--accent` is `#60A5FA`, yielding **2.54:1** contrast against `#FFFFFF` — fails **SC 1.4.3**.
  5. **Muted & solar tokens on light surfaces:** Light `--ink-muted` (`#6B707B`) on `--bg-alt` (`#EFEFEB`) = **4.31:1** (fails **SC 1.4.3** for normal text); light `--solar` (`#D97706`) on `--bg` (`#F7F7F4`) = **2.97:1** (unused today, latent design-token trap).
- **Expected behaviour:** All normal text `< 18pt` (`24px`, or `< 14pt` bold) must achieve `>= 4.5:1` contrast (SC 1.4.3), and all standalone interactive controls must meet `>= 24×24 CSS px` target size (SC 2.5.8).
- **Evidence:**
  - Live Chrome measurement (`cdp_report.json` lines 18–21): `slider: { w: 387, h: 20 }`.
  - Exact WCAG relative-luminance script results: `3.73:1` (`CityLoopScreens` `#FFFFFF` on `#D95F30`), `2.67:1` / `3.20:1` (`ProjectShowcase` filter `<sup>`), `2.54:1` (dark `::selection`), `4.31:1` (`#6B707B` on `#EFEFEB`), `2.97:1` (`#D97706` on `#F7F7F4`).
  - Reference: WCAG 2.2 SC 1.4.3 & SC 2.5.8 — https://www.w3.org/TR/WCAG22/#contrast-minimum and https://www.w3.org/TR/WCAG22/#target-size-minimum
- **Reproduction steps:**
  1. Inspect computed bounding box of `[role="slider"]` on `/` (`height: 20px`).
  2. Compute contrast on active tab on `/projects/cityloop`, inactive filter `<sup>` on `/`, and highlighted text selection in dark mode.
- **Root cause:** Opacity stacking (`opacity-70`) on an already near-threshold muted token (`4.63:1`), light text on terracotta `#D95F30`, single hardcoded white `#ffffff` for `::selection` across both themes, and `h-5` (`20px`) slider hit-area height.
- **Impact:** Directly contradicts the portfolio's explicit README claim (`"WCAG 2.2 AA contrast verification"`) and degrades legibility and pointer usability for low-vision and motor-impaired users.
- **Recommended implementation:**
  1. `TampereHorizon.tsx`: Change slider container from `h-5` to `min-h-7` (`28px`) or `h-8` (`32px`), add `Home` (`0`), `End` (`23.98`), `PageUp` (`+3h`), `PageDown` (`-3h`) key handlers, and add `onPointerCancel={() => { draggingRef.current = false }}`.
  2. `CityLoopScreens.tsx`: Use dark text `#14100E` on `#D95F30` (contrast **4.87:1**) or darken active tab background to `#B5451B` with `#FFFFFF` text (contrast **5.30:1**).
  3. `ProjectShowcase.tsx`: Remove `opacity-70` from the filter count (keep `color: var(--ink-muted)` at full opacity — `4.63:1` light / `5.42:1` dark, or darken light `--ink-muted` to `#5F646F` for `>= 5.0:1` on both `--bg` and `--bg-alt`).
  4. `globals.css`: Define `--selection-ink: #FFFFFF` in light mode and `--selection-ink: #0B0C0F` in dark mode (`#0B0C0F` on `#60A5FA` = **7.69:1**), and darken light `--ink-muted` to `#5F646F` (`5.14:1` on `--bg-alt`, `5.53:1` on `--bg`).
- **Acceptance criteria:**
  - All five measured contrast pairs reach `>= 4.5:1`.
  - `TampereHorizon` slider hit target height is `>= 24px` (ideally `>= 28px`) and supports `Home`/`End`/`PageUp`/`PageDown`.
- **Regression tests:** Automated `axe-core` contrast sweep in Playwright across `/` and all `/projects/*` routes in both light and dark modes, plus unit test for `TampereHorizon` keyboard shortcuts.

---

### `PORT-A11Y-004`

- **Title:** `InteractiveCompare` and `CityLoopScreens` declare `role="tablist"` / `role="tab"` without WAI-ARIA keyboard navigation or `tabpanel` linkage
- **Priority:** P2
- **Confidence:** High
- **Category:** Accessibility
- **Affected files:**
  - `src/components/InteractiveCompare.tsx` (lines 30–84)
  - `src/components/CityLoopScreens.tsx` (lines 57–107)
- **Observed behaviour:** Both components render `role="tablist"` with `role="tab"` and `aria-selected`, yet omit:
  - `role="tabpanel"` and `aria-controls` / `aria-labelledby` IDs linking each tab to its preview panel.
  - Roving `tabIndex` (`tabIndex={selected ? 0 : -1}`).
  - `ArrowLeft`, `ArrowRight`, `Home`, and `End` keyboard handlers.
- **Expected behaviour:** Components declaring `role="tablist"` must conform to the WAI-ARIA APG Tabs Pattern: `ArrowLeft`/`ArrowRight` (and `Home`/`End`) switch and focus tabs, inactive tabs have `tabIndex={-1}`, and the associated view region has `role="tabpanel"` linked via `aria-controls` and `aria-labelledby`.
- **Evidence:**
  - Live Chrome CDP test on `/projects/valo` (`cdp_report.json` lines 143, 148–149, 225): `hasTabpanel: false`, `tabIndex: null`, `ariaControls: null`, and pressing `ArrowRight` while focused on `"Day timeline (Light)"` left `afterArrowRightSelected: "Day timeline (Light)"` unchanged.
  - Reference: WAI-ARIA APG Tabs Pattern — https://www.w3.org/WAI/ARIA/apg/patterns/tabs/
- **Reproduction steps:**
  1. Open `/projects/valo` or `/projects/cityloop`.
  2. Tab to the selected tab button (`"Day timeline (Light)"` or `"Moodcast Home"`).
  3. Press `ArrowRight`. Nothing happens.
- **Root cause:** ARIA roles (`tablist`/`tab`) were added declaratively without implementing the accompanying keyboard state machine and panel linkage.
- **Impact:** Screen readers announce "Tab, 1 of 4" and instruct users to use Arrow keys, which silently fail—worse UX than plain buttons with `aria-pressed`.
- **Recommended implementation:**
  - Either implement the full WAI-ARIA Tabs pattern (roving `tabIndex`, `onKeyDown` handling `ArrowRight`/`ArrowLeft`/`Home`/`End` moving focus and active index, `useId()`-based `id`/`aria-controls`/`aria-labelledby` with `role="tabpanel"`), OR replace `role="tablist"`/`role="tab"`/`aria-selected` with a plain `role="group"` of `<button aria-pressed={selected}>` controls. Implementing full WAI-ARIA Tabs is straightforward (~20 lines) and preferable here.
- **Acceptance criteria:**
  - Focusing the active tab and pressing `ArrowRight`, `ArrowLeft`, `Home`, and `End` moves both selection and DOM focus cyclically.
  - Each tab's `aria-controls` matches the `id` of a `role="tabpanel"` element whose `aria-labelledby` points back to the active tab.
- **Regression tests:** Playwright keyboard test on `/projects/valo` and `/projects/cityloop` verifying `ArrowRight`/`ArrowLeft`/`Home`/`End` tab switching and `role="tabpanel"` linkage.

---

### `PORT-A11Y-005`

- **Title:** Invalid HTML5 `<dl>` element ordering, skipped heading levels (`H1 → H3`), inconsistent stat headings, and non-keyboard-scrollable tall lightbox
- **Priority:** P2
- **Confidence:** High
- **Category:** Accessibility / Frontend
- **Affected files:**
  - `src/app/projects/valo/page.tsx` (lines 346–354)
  - `src/app/projects/kajo/page.tsx` (lines 268–274)
  - `src/components/CityLoopScreens.tsx` (line 53)
  - `src/app/projects/noise-experiment/page.tsx` (line 91)
  - `src/components/Lightbox.tsx` (lines 103–109)
- **Observed behaviour:** Four structural HTML/keyboard semantics violations verified in live DOM:
  1. **Invalid `<dl>` child order:** `valo/page.tsx` and `kajo/page.tsx` place `<dd>` *before* `<dt>` inside `<dl><div>` (`["DD", "DT"]`). Under WHATWG HTML §4.4.9, a `<dt>` (name) must precede `<dd>` (value) inside `<dl>` groups.
  2. **Skipped heading level on `/projects/cityloop`:** `CityLoopScreens.tsx` renders `<h3>Scroll through the four full-height Tampere screens</h3>` immediately following the page's `<h1>`, skipping `<h2>`.
  3. **Inconsistent heading semantics on `/projects/noise-experiment`:** The three top stat cards inside `<figure>` use `<h2>` (`Objective speed held steady`, `Silent vs. loud mean difference`, `Subjective focus dropped`), elevating figure captions to the same outline level as the main case study sections (`Lab protocol`, `Statistical split`, `UX takeaway`), whereas `eeg-adhd/page.tsx` correctly uses `<p>`.
  4. **Unscrollable `tallScroll` Lightbox for keyboard users:** `Lightbox.tsx` line 103 renders `<div className="... overflow-y-auto">` without `tabIndex={0}` (or an accessible region role/label), so keyboard-only users cannot scroll tall screenshots (`/projects/cityloop`) inside the modal.
- **Expected behaviour:** Valid HTML5 `<dt>`-then-`<dd>` DOM order (using CSS `flex flex-col-reverse` when displaying the number visually on top), monotonic heading outline (`H1 → H2 → H3`), consistent non-heading stat card titles inside `<figure>`, and keyboard-focusable scrollable containers (`tabIndex={0}`).
- **Evidence:**
  - Live DOM inspection (`cdp_report.json`):
    - `valoDark.dlOrder` lines 208–224: `["DD", "DT"]` × 4.
    - `/projects/cityloop` headings lines 311–313: `H1` followed immediately by `H3: Scroll through the four full-height Tampere screens`.
    - `/projects/noise-experiment` headings lines 353–358: 3 stat card `H2`s interleaved before body `H2`s.
    - `cityloopLightbox` lines 449–450: `hasScroller: true, scrollerTabIndex: null`.
  - Reference: WHATWG HTML `<dl>` content model — https://html.spec.whatwg.org/multipage/grouping-content.html#the-dl-element ; WCAG 2.2 SC 1.3.1 & SC 2.1.1.
- **Reproduction steps:**
  1. Inspect DOM of metric grids in `/projects/valo` and `/projects/kajo`.
  2. Inspect heading outline on `/projects/cityloop` and `/projects/noise-experiment`.
  3. Open a CityLoop thumbnail lightbox and try pressing `ArrowDown` or `PageDown` via keyboard.
- **Root cause:** Visual-first element ordering inside `<dl>` instead of CSS reordering, reusing `<h3>` inside an above-body widget on CityLoop, inconsistent stat markup across research case studies, and omitting `tabIndex={0}` on the lightbox overflow container.
- **Impact:** Screen readers misread metric definitions, document outline navigation is broken on CityLoop and noisy on Noise Experiment, and keyboard users cannot view anything below the fold in tall lightboxes.
- **Recommended implementation:**
  1. In `valo/page.tsx` and `kajo/page.tsx`, put `<dt>` before `<dd>` in DOM order and apply `flex flex-col-reverse gap-1` to the wrapper `<div>` to preserve the exact visual layout.
  2. Change `CityLoopScreens.tsx` line 53 from `<h3>` to `<h2>` (or `<p className="font-display ...">`).
  3. Change `noise-experiment/page.tsx` line 91 from `<h2>` to `<p>` (matching `eeg-adhd/page.tsx`).
  4. In `Lightbox.tsx` line 103, add `tabIndex={0}` and `aria-label={`Scrollable full view: ${alt}`}` on the `tallScroll` container div so keyboard users can Tab into it and scroll with Arrow/Page keys.
- **Acceptance criteria:**
  - All `<dl> > div` groups across the site have `DT` preceding `DD`.
  - No page skips heading levels (`H1 → H3` eliminated).
  - Keyboard users can Tab to the `tallScroll` lightbox region and scroll it with `ArrowDown`/`PageDown`.
- **Regression tests:** Playwright + `axe-core` heading-order and scrollable-region-focusable rules across all 9 routes.

---

### `PORT-A11Y-006`

- **Title:** Redundant focusable links per project card (16 Tab stops for 8 projects) and `aria-hidden="true"` on interactive `<a>` elements in `ProjectShowcase`
- **Priority:** P2
- **Confidence:** High
- **Category:** Accessibility / UX
- **Affected files:**
  - `src/components/ProjectShowcase.tsx` (lines 95–133, 181–248, 256–299, 313–494)
- **Observed behaviour:**
  1. Every project card (`ValoStage`, `KajoStage`, `TalosFullStage`, `StandardProjectTile`) renders **two** separate `<TransitionLink>` anchors to the exact same `project.href`—one wrapping the preview stage and one wrapping the headline/byline—forcing keyboard and screen-reader users to step through **16 Tab stops** for 8 projects.
  2. `ValoStage` (lines 95–101) and `KajoStage` (lines 181–187) additionally render a **third** `<TransitionLink href={project.href} tabIndex={-1} aria-hidden="true">` wrapping `InlineStageArrow`. Putting `aria-hidden="true"` on an `<a href>` is an ARIA anti-pattern and unnecessary DOM duplication.
- **Expected behaviour:** Each project card should expose a single clean keyboard link (using the CSS stretched-link pattern on the headline `<a>` with elevated `z-index` on the interactive mode toggle buttons), and decorative arrows should be plain `aria-hidden="true"` `<span>` elements rather than hidden `<a>` tags.
- **Evidence:** Direct code inspection of `ProjectShowcase.tsx` lines 95–133, 181–248, 256–299, 313–494.
- **Reproduction steps:**
  1. Open `/` and press `Tab` through the Work section.
  2. Observe two separate tab stops per project (`"Open Valo case study"` then the headline link, repeating for all 8 projects).
- **Root cause:** Because `ValoStage` and `KajoStage` contain `<button>` toggles inside the stage card, the card couldn't simply be wrapped in one outer `<a>`, so duplicate sibling links were added everywhere—including on cards with no inner buttons (`TalosFullStage`, `StandardProjectTile`).
- **Impact:** Doubles keyboard navigation fatigue on the homepage and creates redundant screen-reader link announcements.
- **Recommended implementation:**
  - Make `<article className="project-entry relative ...">` the positioning context, keep ONE semantic `<TransitionLink href={project.href}>` on the `<h3>` headline using a `::after` pseudo-element (`after:absolute after:inset-0 after:z-10`) to make the entire card clickable, and place the `Day UI`/`Dark UI` and `Night`/`Red vision` toggle groups at `relative z-20` above the stretched link.
  - Render `InlineStageArrow` as a non-interactive `<span>` (`pointer-events-none`) instead of a hidden `<TransitionLink>`.
- **Acceptance criteria:**
  - Each project card has exactly **1** link (`<a>`) in the accessibility tree and Tab order.
  - Clicking anywhere on the stage preview navigates to the case study, while clicking `Day UI`/`Dark UI` or `Night`/`Red vision` switches modes without navigating.
- **Regression tests:** Playwright test asserting `document.querySelectorAll('#work article a').length === 8` in `"All"` view and verifying mode toggle clicks do not navigate.

---

### `PORT-SEO-001`

- **Title:** All 8 case study pages emit generic homepage `twitter:title` & `twitter:description`, lose `og:site_name`/`og:locale`, and Talos OG image shows wrong year (`2025`)
- **Priority:** P2
- **Confidence:** High
- **Category:** Frontend / SEO
- **Affected files:**
  - `src/app/layout.tsx` (lines 49–64)
  - `src/app/projects/valo/page.tsx` (lines 13–25)
  - `src/app/projects/kajo/page.tsx` (lines 13–25)
  - `src/app/projects/talos/page.tsx` (lines 12–24)
  - `src/app/projects/mytown/page.tsx` (lines 12–24)
  - `src/app/projects/cityloop/page.tsx` (lines 12–24)
  - `src/app/projects/playpal/page.tsx` (lines 13–25)
  - `src/app/projects/noise-experiment/page.tsx` (lines 10–22)
  - `src/app/projects/eeg-adhd/page.tsx` (lines 10–22)
  - `src/app/projects/talos/opengraph-image.tsx` (line 9)
- **Observed behaviour:**
  1. Inspecting rendered HTML on `/projects/valo` shows:
     - `<meta name="twitter:title" content="Garv Malik, Product Designer"/>`
     - `<meta name="twitter:description" content="Product designer in Tampere, Finland. M.Sc. Human-Technology Interaction at Tampere University."/>`
     - `og:site_name` and `og:locale` are completely missing from all 8 case study pages (present only on `/`).
  2. `src/app/projects/talos/opengraph-image.tsx` line 9 renders `context: "Conversational AI & Voice UX · 2025"`, contradicting `src/data/projects.ts` (`year: "2026"`, `timeline: "Jan to May 2026"`) and `src/app/projects/talos/page.tsx` (`HTI.560, Tampere University (2026)`).
- **Expected behaviour:** Every case study page should emit project-specific `twitter:title` and `twitter:description`, preserve `og:site_name: "Garv Malik"` and `og:locale: "en_US"`, and display accurate project years across all OG cards.
- **Evidence:**
  - `curl -s http://127.0.0.1:3099/projects/valo` output confirmed `<meta name="twitter:title" content="Garv Malik, Product Designer"/>` alongside `<meta property="og:title" content="Valo · Garv Malik"/>` and absence of `og:site_name` / `og:locale`.
  - Next.js Metadata merging docs (`node_modules/next/dist/docs/01-app/03-api-reference/04-functions/generate-metadata.md`): `openGraph` and `twitter` objects are shallowly replaced per segment rather than deep-merged.
- **Reproduction steps:**
  1. Fetch `http://127.0.0.1:3099/projects/valo` and inspect `<head>` `<meta>` tags.
  2. Read `src/app/projects/talos/opengraph-image.tsx` line 9 vs `src/data/projects.ts` lines 65–66.
- **Root cause:** Root `layout.tsx` hardcoded homepage `twitter.title`/`twitter.description` instead of leaving them unset (or per-page), and child pages overrode `openGraph` without re-including `siteName`/`locale` or defining `twitter`. `talos/opengraph-image.tsx` was not updated when Talos's year was updated to 2026.
- **Impact:** Sharing any individual case study link on X/Twitter, Slack, or Discord surfaces the wrong homepage title/description alongside the project OG card; Talos's social preview shows an inaccurate year.
- **Recommended implementation:**
  1. Create a small metadata helper `buildCaseStudyMetadata(slug, overrides)` in `src/lib/metadata.ts` (consuming `getProjectBySlug(slug)`) that populates `title`, `description`, `alternates.canonical`, `openGraph` (including `siteName: "Garv Malik"`, `locale: "en_US"`, `type: "article"`), and matching `twitter` (`card: "summary_large_image"`, `creator: "@thegarvmalik"`, `title`, `description`).
  2. Update `src/app/projects/talos/opengraph-image.tsx` line 9 from `"Conversational AI & Voice UX · 2025"` to `"Conversational AI & Voice UX · 2026"` (or source years from `getProjectBySlug()` across all 8 `opengraph-image.tsx` files).
- **Acceptance criteria:**
  - Every `/projects/*` route outputs project-specific `twitter:title`, `twitter:description`, `og:site_name`, and `og:locale`.
  - `talos/opengraph-image.tsx` displays `2026`.
- **Regression tests:** Test script checking rendered `<meta>` tags across all 9 routes for non-homepage `twitter:title` and present `og:site_name`.

---

### `PORT-SEC-002`

- **Title:** Missing HTTP security headers and exposed `X-Powered-By: Next.js` header
- **Priority:** P2
- **Confidence:** High
- **Category:** Security / Deployment
- **Affected files:**
  - `next.config.ts` (lines 1–13)
- **Observed behaviour:** HTTP responses from `next start` include `X-Powered-By: Next.js` and emit **zero** defensive security headers (`X-Content-Type-Options`, `X-Frame-Options` / `frame-ancestors`, `Referrer-Policy`, `Permissions-Policy`, `Content-Security-Policy`).
- **Expected behaviour:** Production responses should disable `X-Powered-By` and send standard baseline security headers (`X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy`, and a compatible `Content-Security-Policy`).
- **Evidence:**
  - `curl -sI http://127.0.0.1:3099/` returned:
    ```
    X-Powered-By: Next.js
    Cache-Control: s-maxage=31536000
    Content-Type: text/html; charset=utf-8
    ```
    with no security headers present.
- **Reproduction steps:** Run `curl -sI http://127.0.0.1:3099/` against local `next start`.
- **Root cause:** `next.config.ts` configures only `turbopack.root` and omits `poweredByHeader: false` and `async headers()`.
- **Impact:** Leaves the site open to clickjacking (iframe embedding), MIME-type sniffing, overly verbose referrer leakage to external links, and unnecessary server fingerprinting.
- **Recommended implementation:**
  - Update `next.config.ts` with `poweredByHeader: false` and `async headers()` applying baseline security headers across `/:path*`:
    - `X-Content-Type-Options: nosniff`
    - `X-Frame-Options: DENY`
    - `Referrer-Policy: strict-origin-when-cross-origin`
    - `Permissions-Policy: camera=(), microphone=(), geolocation=()`
    - Note on `Content-Security-Policy`: because `layout.tsx` uses an inline `THEME_INIT_SCRIPT` and Next.js App Router injects inline hydration scripts, configure a compatible CSP (e.g., `default-src 'self'; img-src 'self' data: blob:; style-src 'self' 'unsafe-inline'; script-src 'self' 'unsafe-inline'; frame-ancestors 'none'; base-uri 'self'; object-src 'none'`) or hash/nonce-based CSP if moving to middleware.
- **Acceptance criteria:**
  - `curl -sI` confirms `X-Powered-By` is absent and all baseline security headers are present without blocking fonts, scripts, PDFs, or images.
- **Regression tests:** Integration check asserting required headers on `/` and `/projects/valo`.

---

### `PORT-FE-002`

- **Title:** `TransitionLink` invokes `document.startViewTransition()` around asynchronous `void`-returning `router.push()`, finishing transitions before the new route renders
- **Priority:** P2
- **Confidence:** High
- **Category:** Frontend / UX
- **Affected files:**
  - `src/components/TransitionLink.tsx` (lines 48–53)
- **Observed behaviour:** `TransitionLink.tsx` executes:
  ```ts
  doc.startViewTransition(() => {
    router.push(targetHref)
  })
  ```
  In the View Transitions API, the browser waits for the callback (or a Promise returned by it) to settle before capturing the "new" DOM snapshot. Because Next.js App Router's `router.push()` returns `void` and commits the route asynchronously via a React transition, the callback returns immediately while the **old** page is still in the DOM. The browser therefore crossfades the old page into itself for 180 ms, and the new page snaps in afterward. Additionally, `targetHref` matching `"/#work"` from `/projects/valo` triggers the same premature snapshot.
- **Expected behaviour:** Either synchronize the View Transition Promise with actual Next.js route commit (e.g., via Next.js's built-in experimental `<ViewTransition>` / React 19 `ViewTransition` API or resolving a Promise in a `useEffect` watching `usePathname()`), OR remove the broken `startViewTransition` wrapper and use standard `<Link>` (which already prefetches instantaneously on static routes).
- **Evidence:**
  - Code: `src/components/TransitionLink.tsx` lines 48–53.
  - Reference: MDN View Transition API — https://developer.mozilla.org/en-US/docs/Web/API/Document/startViewTransition ("The callback can return a Promise; the transition waits until that Promise fulfills before capturing the new state.")
- **Reproduction steps:**
  1. Throttle network or navigate between `/` and `/projects/cityloop` in Chrome DevTools with Animations panel open (slow down to 10%).
  2. Observe the 180 ms root crossfade runs over the old page before the new page DOM mounts.
- **Root cause:** Misassumption that Next.js `router.push()` mutates the DOM synchronously inside `startViewTransition`.
- **Impact:** Creates a subtle visual double-flash / stutter on route changes and adds unnecessary client-side click interception across every link in the app.
- **Recommended implementation:**
  - **Cleanest fix:** Remove the broken synchronous `startViewTransition` call and either adopt React 19 / Next.js 16 native `experimental: { viewTransition: true }` with `<ViewTransition>`, or simplify `TransitionLink` to a standard `<Link>` wrapper (zero flash, instant static-route navigation).
- **Acceptance criteria:**
  - Route transitions either genuinely crossfade old DOM to newly committed DOM (verified via Chrome Animations inspector) or navigate cleanly with zero double-flash.
- **Regression tests:** Playwright navigation check verifying `/` ↔ `/projects/valo` and `/projects/valo` → `/#work` (hash scroll) work reliably.

---

### `PORT-FE-003`

- **Title:** Standalone `npx tsc --noEmit` fails with 9 errors, `tsconfig.json` fails to exclude `.claude/**`, and `package.json` carries unused `gsap` dependencies
- **Priority:** P2
- **Confidence:** High
- **Category:** Frontend / DX
- **Affected files:**
  - `tsconfig.json` (lines 25–33)
  - `package.json` (lines 12–13)
- **Observed behaviour:**
  1. Running `npx tsc --noEmit` fails with exit code `2` and **9 TypeScript errors** inside `.next/dev/types/validator.ts` referencing deleted pre-redesign files (`projects/cityloop/layout.js`, `projects/talos/layout.js`, `sitemap.xml/route.js`, etc.) because `tsconfig.json` includes `.next/dev/types/**/*.ts` even after `next build` succeeds.
  2. `tsconfig.json` line 33 only excludes `["node_modules"]`, omitting `.claude/**` (whereas `eslint.config.mjs` line 26 explicitly ignores `.claude/**`). When Claude creates git worktrees under `.claude/worktrees/**`, `**/*.ts` / `**/*.tsx` in `tsconfig.json` can sweep up worktree files.
  3. `package.json` lists `"@gsap/react": "^2.1.2"` and `"gsap": "^3.14.2"` in production `dependencies`, despite zero imports anywhere in `src/`.
- **Expected behaviour:** `npx tsc --noEmit` should pass cleanly (`exit 0`), `tsconfig.json` should exclude `.claude` (and `.next/dev/types` should either be cleaned or regenerated via `next typegen` in a `"typecheck"` script), and unused packages should be removed.
- **Evidence:**
  - `npx tsc --noEmit` failed: `Found 9 errors in the same file, starting at: .next/dev/types/validator.ts:25` (`TSC_EXIT:2`).
  - `grep -rn "gsap" src/` returned `NONE`.
  - `.claude/worktrees/portfolio-website-review-7548d3` and `.claude/worktrees/kind-brahmagupta-965847` exist locally inside the repo.
- **Reproduction steps:**
  1. Run `npx tsc --noEmit` in `/Users/primary/my-portfolio`.
  2. Run `grep -rn "gsap" src/`.
- **Root cause:** Leftover `.next/dev/types` from an earlier dev session before project layouts were deleted, incomplete `tsconfig.json` `exclude` array, and unpruned dependencies after replacing GSAP with CSS `IntersectionObserver` (`Reveal.tsx`).
- **Impact:** Breaks standard developer/CI typechecking (`tsc --noEmit`), risks type collisions with `.claude/worktrees`, and bloats `node_modules`/lockfile with unused packages.
- **Recommended implementation:**
  1. Remove `gsap` and `@gsap/react` from `package.json` and regenerate `package-lock.json`.
  2. Add `".claude"` to `tsconfig.json` `exclude`.
  3. Add `"typecheck": "next typegen && tsc --noEmit"` to `package.json` `scripts` (and remove stale `.next/dev` locally).
- **Acceptance criteria:**
  - `npm run typecheck` (`next typegen && tsc --noEmit`) exits `0` with 0 errors.
  - `gsap` and `@gsap/react` are removed from `package.json`.
- **Regression tests:** Run `npm run typecheck && npm run lint && npm run build` in CI.

---

### `PORT-UX-004`

- **Title:** `ChapterRail` scroll-spy lags behind anchor jumps and can fail to highlight short final sections
- **Priority:** P2
- **Confidence:** High
- **Category:** UX / Frontend
- **Affected files:**
  - `src/components/ChapterRail.tsx` (lines 21–35)
- **Observed behaviour:** `ChapterRail` configures `IntersectionObserver` with `rootMargin: "-18% 0px -65% 0px"` (creating a narrow 17%-tall observation band between 18% and 35% of the viewport height). Because `StoryBlock` uses `scroll-mt-28` (`112px` = 12.4% on a 900 px viewport), jumping to an anchor places the target section heading *above* the 18% threshold—so `ChapterRail` can remain stuck on the *previous* section. Furthermore, short final sections (e.g., `Reflection`) at the bottom of a case study cannot scroll up past 35% from the top once the document hits max scroll, preventing the last chapter from ever highlighting.
- **Expected behaviour:** Clicking a chapter link or scrolling a section's heading into the top reading zone should immediately activate that chapter in `ChapterRail`, and reaching the bottom of the page should activate the final chapter.
- **Evidence:**
  - Live Chrome CDP test on `/projects/talos` (`cdp_report.json` lines 444–447): calling `document.getElementById('handoff').scrollIntoView()` left `ChapterRail` active on `"Why fake empathy fails"` (`#tone`) instead of `"The QR handoff pivot"` (`#handoff`).
- **Reproduction steps:**
  1. Open `/projects/talos` at `1440×900`.
  2. Click `"The QR handoff pivot"` or scroll `#handoff` to the top of the viewport, then scroll all the way to the bottom (`#lessons`).
  3. Observe the active indicator in `ChapterRail`.
- **Root cause:** Narrow `IntersectionObserver` `rootMargin` (`-18% 0px -65% 0px`) does not align with `scroll-mt-28` (`112px`) and lacks an active-link click update or bottom-of-page fallback.
- **Impact:** Erodes orientation in long case studies when users click rail links expecting the indicator to jump to the selected chapter.
- **Recommended implementation:**
  - Compute active section by tracking the last section whose `getBoundingClientRect().top <= 140` (aligned with `scroll-mt-28` = `112px` + buffer) inside a `requestAnimationFrame`-throttled passive `scroll` listener (plus `onClick={() => setActiveId(ch.id)}` on links), and activate the final chapter when `window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 48`.
  - Also add `aria-current={active ? "location" : undefined}` on the active `<a href>` for screen-reader state communication.
- **Acceptance criteria:**
  - Clicking any link in `ChapterRail` immediately activates that item and sets `aria-current="location"`.
  - Scrolling to the bottom of any case study highlights the final chapter.
- **Regression tests:** Playwright test on `/projects/talos` and `/projects/valo` verifying clicking each chapter rail link updates `aria-current="location"`.

---

### `PORT-UX-005`

- **Title:** Uneven phone-card height in `/projects/kajo` mobile strip and non-scrollable shrunken tall screens in `/projects/talos` lightbox
- **Priority:** P2
- **Confidence:** High
- **Category:** Design / UX
- **Affected files:**
  - `src/app/projects/kajo/page.tsx` (lines 185–193)
  - `src/app/projects/talos/page.tsx` (lines 26–37, 82–97)
- **Observed behaviour:**
  1. On `/projects/kajo`, `MOBILE_SCREENS` includes `/kajo/map-night-mobile.jpg` (actual size `585×996`, aspect `0.587`) alongside five `585×1266` (`0.462`) screenshots. All six use `width={390} height={844}` with `w-full h-auto` (no fixed aspect container), so once loaded `map-night-mobile.jpg` renders ~21% shorter (`~332px` vs `418px`) than its siblings, breaking the horizontal strip baseline.
  2. On `/projects/talos`, `emergency.png` (`662×1996`, aspect `0.332`) and `settings.png` (`662×1855`, aspect `0.357`) are long scrolling screens cropped to `aspect-[9/19.5]` in the strip, yet their `LightboxTrigger` omits `tallScroll`. Clicking them shrinks the tall screenshot down to fit `82vh` (~`240px` wide!), making small UI text difficult to read instead of letting users scroll vertically like in CityLoop.
- **Expected behaviour:** Horizontal mobile strips should maintain uniform frame height (`aspect-[9/19.5]` with `object-cover object-top`), and tall scrolling screenshots (`height / width > 2.3`) should pass `tallScroll` to `LightboxTrigger`.
- **Evidence:**
  - `sips` audit: `/kajo/map-night-mobile.jpg` is `585×996` vs `585×1266` for all other Kajo mobile images; `/talos/emergency.png` is `662×1996` and `/talos/settings.png` is `662×1855`.
  - Code: `kajo/page.tsx` line 185 lacks `aspect-[9/19.5]`; `talos/page.tsx` line 82 omits `tallScroll`.
- **Reproduction steps:**
  1. Open `/projects/kajo`, scroll horizontally to `"Aurora oval map"`, and compare its bottom edge with `"Cloud agreement"` and `"Compare locations"`.
  2. Open `/projects/talos`, click `"Crisis escalation"` or `"10-language setup"`, and observe the shrunken narrow image inside the lightbox.
- **Root cause:** Missing uniform aspect container on Kajo mobile strip and missing `tallScroll` flag on Talos's two long screens.
- **Impact:** Visible layout raggedness in Kajo's showcase strip and illegible zoomed-out lightboxes on Talos.
- **Recommended implementation:**
  - Wrap Kajo's mobile strip images in `aspect-[9/19.5]` with `w-full h-full object-cover object-top` (matching `talos/page.tsx` line 87).
  - Add `tallScroll?: boolean` to `TALOS_SCREENS` entries `emergency.png` and `settings.png` (and pass `tallScroll={s.tallScroll}` to `LightboxTrigger`).
- **Acceptance criteria:**
  - All 6 phone frames in `/projects/kajo` have identical rendered height.
  - Clicking `emergency.png` or `settings.png` on `/projects/talos` opens a readable, scrollable lightbox.
- **Regression tests:** Playwright test asserting equal bounding-box heights across all `#gates` phone frames on `/projects/kajo`.

---

### `PORT-FE-004`

- **Title:** Duplicated theme store implementation across components and missing timer cleanup on unmount in `CopyEmail`
- **Priority:** P3
- **Confidence:** High
- **Category:** Frontend
- **Affected files:**
  - `src/components/SiteHeader.tsx` (lines 11–28)
  - `src/components/TampereHorizon.tsx` (lines 5, 19–34)
  - `src/components/CopyEmail.tsx` (lines 9, 15–16)
- **Observed behaviour:** `THEME_CHANGE_EVENT`, `subscribeTheme`, `getClientTheme`, and `getServerTheme` are duplicated identically across `SiteHeader.tsx` and `TampereHorizon.tsx`. In `CopyEmail.tsx`, `timerRef.current = setTimeout(...)` is never cleared on component unmount.
- **Expected behaviour:** Single shared theme store module (`src/lib/theme.ts`) and proper `useEffect` unmount cleanup of `timerRef.current` in `CopyEmail.tsx`.
- **Evidence:** Direct code comparison of `SiteHeader.tsx` lines 11–28, `TampereHorizon.tsx` lines 5 & 19–34, and `CopyEmail.tsx` lines 9–17.
- **Reproduction steps:** Inspect the cited line ranges.
- **Root cause:** Client islands were authored independently without extracting a shared `lib/theme.ts` hook.
- **Impact:** Increases maintenance drift (contributing directly to `PORT-DATA-001` and `PORT-FE-001`).
- **Recommended implementation:** Consolidate theme state into `src/lib/theme.ts` (consumed by both `SiteHeader` and `TampereHorizon`) and add `useEffect(() => () => clearTimeout(timerRef.current), [])` in `CopyEmail.tsx`.
- **Acceptance criteria:** Theme event name and storage key exist in exactly one source file; `CopyEmail` clears its timer on unmount.
- **Regression tests:** Unit test verifying `CopyEmail` clears pending timeout on unmount.

---

### `PORT-SEO-002`

- **Title:** `sitemap.ts` gives legacy `0.9` priority only to `talos` instead of flagship `valo`/`kajo`, and `not-found.tsx` inherits homepage `<title>`
- **Priority:** P3
- **Confidence:** High
- **Category:** SEO / Frontend
- **Affected files:**
  - `src/app/sitemap.ts` (line 20)
  - `src/app/not-found.tsx` (lines 1–32)
- **Observed behaviour:**
  1. `sitemap.ts` line 20 computes `priority: project.slug === "talos" ? 0.9 : 0.8`, giving `talos` higher sitemap priority than the newer flagship projects `valo` and `kajo` (which sit in Row 1 on the homepage).
  2. `/does-not-exist` renders `<title>Garv Malik, Product Designer</title>` (inherited from root `layout.tsx`) instead of a 404-specific title like `"Page not found · Garv Malik"`.
- **Expected behaviour:** Flagship projects (`valo`, `kajo`, `talos`) share top project priority (`0.9`) or derive priority from a `featured` field in `PROJECTS`, and `not-found.tsx` exports `metadata: Metadata = { title: "Page not found", robots: { index: false, follow: false } }`.
- **Evidence:**
  - `curl -s http://127.0.0.1:3099/sitemap.xml` showed `valo: 0.8`, `kajo: 0.8`, `talos: 0.9`.
  - `cdp_report.json` line 394: `/does-not-exist` had `title: "Garv Malik, Product Designer"`.
- **Reproduction steps:** Fetch `/sitemap.xml` and `/does-not-exist`.
- **Root cause:** `sitemap.ts` was not updated after `valo` and `kajo` became flagship entries; `not-found.tsx` omitted a `metadata` export.
- **Impact:** Minor SEO/browser-tab polish gap.
- **Recommended implementation:** Update `sitemap.ts` priority logic (e.g., `["valo", "kajo", "talos"].includes(project.slug) ? 0.9 : 0.8`) and export `metadata` in `not-found.tsx`.
- **Acceptance criteria:** `/sitemap.xml` reflects current flagship priorities; 404 page renders a distinct `<title>` and `noindex` robots tag.
- **Regression tests:** Check `/sitemap.xml` and `/does-not-exist` `<title>` in route smoke test.

---

### `PORT-OPS-001`

- **Title:** Tracked local tool config (`.claude/launch.json`), restrictive file modes on `public/` files, and untracked `.DS_Store` clutter
- **Priority:** P3
- **Confidence:** High
- **Category:** Deployment / Repo Hygiene
- **Affected files:**
  - `.claude/launch.json` (tracked in Git)
  - `public/robots.txt` (mode `0600`)
  - `public/*.png` (`Button_System.png`, `Colors.png`, `Form_Controls.png`, `create-game.png`, `events.png`, `home-screen.png`, `home.png`, `sitemap.png`, `support-hub.png` — mode `0700` executable!)
- **Observed behaviour:** `.claude/launch.json` is committed to `main`. Several static assets in `public/` have Unix mode `0700` (executable bit set, non-world-readable) and `public/robots.txt` has mode `0600`.
- **Expected behaviour:** Local agent/IDE launch configs should be gitignored (`.claude/`), and static public assets should have standard `0644` permissions (`rw-r--r--`).
- **Evidence:** `git ls-files` listed `.claude/launch.json`; `ls -lh public/` showed `-rw-------@` on `robots.txt` and `-rwx------@` on 9 PNGs.
- **Reproduction steps:** Run `git ls-files | grep .claude` and `ls -la public/`.
- **Root cause:** macOS Finder/export permissions preserved into Git (`100755` executable mode) and `.claude/` omitted from `.gitignore`.
- **Impact:** Non-world-readable `0600`/`0700` permissions can occasionally break non-root static file servers or containerized builds (`nginx`/Docker copy preserving permissions), and `.claude/` adds editor noise to the repo.
- **Recommended implementation:** `chmod 644` on all files in `public/` (clearing executable bits in Git index), and add `.claude/` to `.gitignore` (`git rm --cached .claude/launch.json`).
- **Acceptance criteria:** All files in `public/` have `0644` permissions (`100644` in Git) and `.claude/` is gitignored.
- **Regression tests:** N/A (one-time repo hygiene check).

---

### `PORT-PERF-002`

- **Title:** Missing responsive `sizes` attributes on `<Image>` components and AVIF format not enabled in `next.config.ts`
- **Priority:** P3
- **Confidence:** High
- **Category:** Performance
- **Affected files:**
  - `next.config.ts` (lines 7–11)
  - `src/components/ProjectShowcase.tsx` (lines 110–121, 204–235, 274–280, 325–379, 468–480)
  - `src/components/InteractiveCompare.tsx` (lines 74–82)
  - `src/components/CityLoopScreens.tsx` (lines 97–104, 120–126)
  - `src/app/projects/*/page.tsx` (`<Image>` usages)
- **Observed behaviour:** None of the `<Image>` components provide a `sizes` attribute. As verified in live headless Chrome (`cdp_report.json` lines 112, 120, 128), `564×356` tiles in the filtered project grid requested `w=1920` from `/_next/image` (nearly 3.5× wider than CSS width; 1.7× wider even at 2× DPR). Furthermore, `next.config.ts` omits `images: { formats: ["image/avif", "image/webp"] }`, leaving AVIF compression disabled.
- **Expected behaviour:** Fluid responsive `<Image>` components (`className="w-full ..."`) should declare accurate `sizes` (e.g., `"(max-width: 1024px) 100vw, 58vw"` for 7-col tiles, `"(max-width: 768px) 100vw, 50vw"` for 2-col grids, `"210px"` for mobile strips), and `next.config.ts` should enable `avif` + `webp`.
- **Evidence:** Live Chrome `cdp_report.json` lines 112–134: `src: "/_next/image?url=%2Fvalo%2Fday-light-desktop.jpg&w=1920&q=75"` for `rendered: "564x356"`.
- **Reproduction steps:** Filter Work to `"Live software"` at `1440×900` and inspect `img.currentSrc` on the 3 tiles.
- **Root cause:** Next.js `<Image>` with static `width`/`height` and no `sizes` generates a `1x`/`2x` `srcSet` from the declared `width` prop (e.g., `width={900}` → `2x` picks `1920w`) rather than matching viewport layout width.
- **Impact:** Wastes mobile/desktop image bytes (especially on 375 px phones fetching 1280w/2560w desktop images).
- **Recommended implementation:**
  1. Add `images: { formats: ["image/avif", "image/webp"] }` to `next.config.ts`.
  2. Add accurate `sizes` props to all fluid `<Image>` elements across `ProjectShowcase`, `InteractiveCompare`, `CityLoopScreens`, and case study pages.
- **Acceptance criteria:**
  - At `375×812` and `1440×900`, `img.currentSrc` requests a Next.js image width within `<= 2.2×` of the rendered CSS width.
  - `/_next/image` negotiates `image/avif` on supporting browsers.
- **Regression tests:** Playwright check verifying `sizes` presence on fluid `<Image>` tags.

---

## E. Architecture and Engineering Review

1. **Fragmented Theme Architecture (`globals.css`, `layout.tsx`, `SiteHeader.tsx`, `TampereHorizon.tsx`, `InteractiveCompare.tsx`):**
   - Theme state is currently split across four disconnected mechanisms: an inline `<head>` script setting `data-theme`, duplicated `useSyncExternalStore` wrappers in two components, Tailwind v4 `dark:` utilities still wired to `@media (prefers-color-scheme: dark)` instead of `[data-theme="dark"]`, and component-level `darkCanvas` boolean props assuming light mode.
   - **Structural fix:** Consolidate into a single `src/lib/theme.ts` store + `@custom-variant dark` in `globals.css` + semantic CSS variables (`var(--ink)`, `var(--bg)`, `var(--surface)`) everywhere rather than hardcoded hex values in JS styles.

2. **Media & Asset Pipeline Gaps (`public/` + `Lightbox.tsx`):**
   - Mixing freshly optimized 60–110 KB JPEGs (`valo/`, `kajo/`) with legacy 3–11 MB 40–65 MP PNGs (`dining.png`, `Button_System.png`) and 116 MB of dead `.mp4` videos reflects an incomplete redesign cleanup. Serving raw `<img src>` inside `LightboxTrigger` magnifies that legacy debt into a real runtime performance risk.
   - **Structural fix:** Prune `public/`, establish an image budget (`<= 2400px` wide, compressed WebP/PNG/JPEG), and route `LightboxTrigger` through Next.js image optimization.

3. **Zero Automated Verification Despite High-Trust Claims:**
   - The repository has no unit test runner (Vitest/Jest), no E2E runner (Playwright), and no `axe-core` audit script, yet the About section lists `Playwright & axe-core` and README claims `"WCAG 2.2 AA contrast verification"`. Almost every P1/P2 defect in this report (dark-mode tab contrast, unreachable mobile drawer close button, broken Talos filtered aspect ratio, vertical filter scrollbar, `TampereHorizon` desync) would have been caught automatically by a 10-test Playwright + `axe-core` suite.

4. **Metadata Duplication & Shallow-Merge Pitfall:**
   - All 8 project pages manually repeat `export const metadata: Metadata = { ... }` with hardcoded canonical URLs and partial `openGraph` blocks, causing `twitter` and `og:site_name`/`og:locale` drift. Centralizing metadata construction via `src/data/projects.ts` eliminates an entire class of drift bugs (including the wrong `2025` year in `talos/opengraph-image.tsx`).

---

## F. Design and UX Review

### What Already Works Well (Preserve)
- **Editorial typography & restraint:** Newsreader display headlines with italic emphasis paired with Geist UI copy and Geist Mono tabular figures look genuinely mature and intentional (`01-desktop-home-light.png`).
- **Above-the-fold composition:** Putting the flagship Valo + Kajo work row immediately visible on the first desktop screen without an artificial splash loader is a strong portfolio choice.
- **Copy quality & honesty:** Case studies are specific, structured, scannable, and grounded in concrete design/engineering trade-offs rather than buzzwords.
- **Clean responsive zero-page-overflow:** Document-level horizontal overflow is zero across `1440×900`, `768×1024`, and `375×812` on all tested pages.

### Verified Visual & UX Weaknesses Requiring Fix
- **Filter bar scrollbar eyesore (`01-desktop-home-light.png`, `05-mobile-home-light.png`):** A native vertical scrollbar sits directly over `"Research & AI 4"` on desktop and cuts it off on mobile (`PORT-UX-003`).
- **Dark-mode tab collapse (`04-valo-dark-interactive-compare.png`):** On `/projects/valo` in dark mode, the `InteractiveCompare` tabs visually vanish into `#121419` (`PORT-A11Y-001`).
- **Severely cropped product previews (`02-desktop-kajo-redvision.png`, `03-desktop-filter-live-software.png`):** Kajo's Red Vision second phone shows sliced desktop text (`"le tonight"`), and Talos's filtered card zooms into cropped mid-sentence chat copy (`PORT-UX-001`, `PORT-UX-002`).
- **Broken `TampereHorizon` feedback (`02-desktop-kajo-redvision.png`):** Shows a bright amber sun on a light page labelled `"21:07 · Polar night sky"` after toggling the header theme button (`PORT-DATA-001`).
- **Mobile drawer keyboard dead-end:** Keyboard users cannot Tab to the visible Close (`×`) button (`PORT-A11Y-002`).
- **Tab-list & lightbox keyboard dead-ends:** Arrow keys don't operate `role="tablist"` (`PORT-A11Y-004`), and tall lightboxes cannot be scrolled via keyboard (`PORT-A11Y-005`).

---

## G. Testing Results

| Test | Result | Evidence |
|---|---|---|
| **Production build (`npm run build`)** | **Pass** | Next.js 16.2.1 (Turbopack) compiled in 2.5s; 22/22 static routes prerendered (`BUILD_EXIT:0`). |
| **ESLint (`npm run lint`)** | **Pass** | Zero warnings or errors (`LINT_EXIT:0`). |
| **TypeScript (`npx tsc --noEmit`)** | **Fail** | Exit `2` — 9 errors in stale `.next/dev/types/validator.ts` (`PORT-FE-003`). |
| **Unit tests** | **Blocked** | No unit test framework or test files exist in repository. |
| **Integration tests** | **Blocked** | No integration/E2E test suite exists in repository. |
| **Browser testing (all 9 routes + 404)** | **Pass (with defects)** | Executed via headless Chrome CDP against `http://127.0.0.1:3099` (AUIT webview timed out). Zero console errors, zero JS exceptions, zero broken images (`naturalWidth === 0` on loaded images), all routes return expected HTTP codes; verified interactive/visual defects logged as `PORT-UX-001..005`, `PORT-A11Y-001..006`, `PORT-DATA-001`. |
| **Accessibility (WCAG 2.2 AA)** | **Fail** | Confirmed contrast failures (`1.00:1`, `1.02:1`, `2.54:1`, `2.67:1`, `3.20:1`, `3.73:1`, `4.31:1`), `20px` slider target size (< 24px), unreachable mobile drawer Close button, missing dialog/tabpanel ARIA semantics, invalid `<dl>` `<dd>`-before-`<dt>`, skipped heading `H1→H3`, non-keyboard-scrollable tall lightbox. |
| **Mobile responsiveness (`375×812` & `768×1024`)** | **Fail** | Zero document horizontal overflow (`375/375` and `753/768`), but Work filter bar spawns dual scrollbars clipping `"Research & AI 4"` (`05-mobile-home-light.png`) and mobile drawer traps focus away from Close button. |
| **API reliability** | **N/A (Blocked/Not Applicable)** | Static portfolio site with zero runtime external API calls. |
| **Timezone & astronomical handling (`TampereHorizon`)** | **Fail** | False `"Polar night sky"` claim at `61.5° N`, static winter thresholds, 30-minute visual-band vs. text mismatch, and theme-toggle desync (`PORT-DATA-001`). |
| **Security & dependency audit** | **Fail** | `npm audit --omit=dev` reports 1 Critical + 4 High vulnerabilities in `next@16.2.1` (`PORT-SEC-001`); missing HTTP security headers + exposed `X-Powered-By` (`PORT-SEC-002`). |

---

## H. Previous Version Comparison

*Not applicable — V1 is the initial baseline audit. Starting with `AUDIT_V2.md`, every finding ID (`PORT-*`) listed above will be tracked individually as `Resolved`, `Partially resolved`, `Still unresolved`, or `Regressed`.*

---

## I. Required Implementation Order

Execute fixes in the following dependency-ordered batches:

### Batch 1: Security, Dependencies & Build Hygiene (Foundational)
- **`PORT-SEC-001`**: Upgrade `next` & `eslint-config-next` to `>=16.4.6`; resolve production `npm audit` Critical/High advisories.
- **`PORT-SEC-002`**: Add `poweredByHeader: false`, security `headers()`, and `images.formats` (`PORT-PERF-002`) in `next.config.ts`.
- **`PORT-FE-003`**: Remove unused `gsap` / `@gsap/react`, exclude `.claude` in `tsconfig.json`, add `"typecheck"` script, clean stale `.next/dev/types`.
- **`PORT-OPS-001`**: Normalize `public/` file permissions to `0644` and gitignore `.claude/`.

### Batch 2: Theme Architecture & `TampereHorizon` Correctness
- **`PORT-FE-001` & `PORT-FE-004`**: Add `@custom-variant dark` to `globals.css`, extract shared `src/lib/theme.ts` with working cross-tab `"storage"` sync, and clean up `CopyEmail` timer unmount.
- **`PORT-DATA-001`**: Rebuild `TampereHorizon.tsx` on a single astronomically accurate Tampere (`61.5° N`) solar-phase source of truth (no `"Polar night sky"`, exact band-to-label alignment, theme-toggle reconciliation).
- **`PORT-A11Y-001` & `PORT-A11Y-003`**: Fix `InteractiveCompare` dark-mode tab tokens, `CityLoopScreens` `#D95F30` contrast, `ProjectShowcase` filter `<sup>` contrast, dark-mode `::selection` contrast, light `--ink-muted` token, and `TampereHorizon` `>= 28px` height + slider keys.

### Batch 3: Core UX, Visual Framing & Asset Optimization
- **`PORT-PERF-001` & `PORT-PERF-002`**: Delete the 117.25 MB of unused assets in `public/`, downscale/recompress the 12 oversized Figma PNGs, optimize `LightboxTrigger` image delivery, and add responsive `sizes` props.
- **`PORT-UX-003`**: Eliminate the vertical/horizontal scrollbar clipping on the Work filter bar.
- **`PORT-UX-001` & `PORT-UX-002`**: Fix `KajoStage` Red Vision right-hand phone asset/framing and `StandardProjectTile` filtered framing for `talos` and `valo`.
- **`PORT-UX-005`**: Normalize `/projects/kajo` mobile strip heights and enable `tallScroll` for Talos's two long screens.
- **`PORT-UX-004` & `PORT-FE-002`**: Fix `ChapterRail` active tracking + `aria-current`, and fix or remove the broken async `TransitionLink` `startViewTransition` wrapper.

### Batch 4: Accessibility & Semantic HTML Compliance
- **`PORT-A11Y-002`**: Fix mobile navigation drawer dialog/modal semantics, reachable Close button, focus restoration ref, and background `inert`.
- **`PORT-A11Y-004`**: Implement full WAI-ARIA Tabs pattern (`ArrowLeft`/`ArrowRight`/`Home`/`End`, roving `tabIndex`, `role="tabpanel"`, `aria-controls`) in `InteractiveCompare` and `CityLoopScreens`.
- **`PORT-A11Y-005`**: Fix `<dt>`-before-`<dd>` order in `valo`/`kajo`, heading hierarchy on `cityloop` & `noise-experiment`, and `tabIndex={0}` on `LightboxTrigger`'s `tallScroll` container.
- **`PORT-A11Y-006`**: Deduplicate project card links to 1 Tab stop per card and remove `aria-hidden="true"` `<a>` wrappers.

### Batch 5: Metadata & SEO Polish + Automated Regression Suite
- **`PORT-SEO-001` & `PORT-SEO-002`**: Centralize case-study metadata helper (fixing `twitter:title`, `twitter:description`, `og:site_name`, `og:locale`), fix `talos/opengraph-image.tsx` year to `2026`, update `sitemap.ts` flagship priorities, and add `not-found.tsx` metadata.
- **Add automated tests:** Lightweight Vitest unit tests (solar math, theme store, metadata helper) + Playwright + `axe-core` E2E verification suite covering all acceptance criteria above.

---

## J. Implementation-Agent Handover

### 1. Concise Objective
Resolve all verified V1 audit defects in `/Users/primary/my-portfolio` across security, dark-mode & WCAG 2.2 AA accessibility, `TampereHorizon` astronomical accuracy, homepage/case-study visual framing, asset bloat, SEO metadata, and Next.js engineering hygiene—without altering the portfolio's editorial Newsreader/Geist aesthetic, copy voice, or static-prerendered App Router architecture.

### 2. Finding IDs to Address
- **Mandatory (P1):** `PORT-SEC-001`, `PORT-A11Y-001`, `PORT-A11Y-002`, `PORT-UX-001`, `PORT-UX-002`, `PORT-UX-003`, `PORT-DATA-001`, `PORT-PERF-001`.
- **Mandatory (P2):** `PORT-FE-001`, `PORT-A11Y-003`, `PORT-A11Y-004`, `PORT-A11Y-005`, `PORT-A11Y-006`, `PORT-SEO-001`, `PORT-SEC-002`, `PORT-FE-002`, `PORT-FE-003`, `PORT-UX-004`, `PORT-UX-005`.
- **Recommended (P3):** `PORT-FE-004`, `PORT-SEO-002`, `PORT-OPS-001`, `PORT-PERF-002`.

### 3. Affected Files
- Config & root: `package.json`, `package-lock.json`, `next.config.ts`, `tsconfig.json`, `.gitignore`, `README.md`
- Styles & layout: `src/app/globals.css`, `src/app/layout.tsx`, `src/app/sitemap.ts`, `src/app/not-found.tsx`
- New shared utilities (recommended): `src/lib/theme.ts`, `src/lib/solar.ts`, `src/lib/metadata.ts`
- Components: `src/components/TampereHorizon.tsx`, `src/components/SiteHeader.tsx`, `src/components/ProjectShowcase.tsx`, `src/components/InteractiveCompare.tsx`, `src/components/CityLoopScreens.tsx`, `src/components/Lightbox.tsx`, `src/components/ChapterRail.tsx`, `src/components/TransitionLink.tsx`, `src/components/CopyEmail.tsx`
- Project pages & OG: `src/app/projects/*/page.tsx`, `src/app/projects/talos/opengraph-image.tsx`
- Public assets: `public/` (prune 117.25 MB dead media, optimize 12 oversized PNGs, normalize `0644` modes)

### 4. Root Causes Summary
1. `next@16.2.1` is behind security patches (`16.4.6+`) and `next.config.ts` sets no security headers.
2. Tailwind CSS v4 `dark:` wasn't bound to `[data-theme="dark"]`, and `InteractiveCompare` mixed theme-reactive `var(--bg-alt)` with hardcoded `#111215` light-mode pill colors.
3. Mobile drawer focus trap excludes the `<header>` Close button (`z-50` vs `z-40`) and lacks `role="dialog"` / `aria-modal` / background `inert`.
4. `TampereHorizon` decoupled `SKY_BANDS` from `describeHour()`, mislabelled `61.5° N` night as `"Polar night sky"`, ignored calendar seasons, and never cleared `customHour` on external theme changes.
5. `ProjectShowcase` used `overflow-x-auto` with `-mb-px`/`<sup>` (forcing vertical scrollbars), crammed desktop/portrait screenshots into mismatched aspect ratios (`KajoStage` Red Vision & filtered `Talos`), and duplicated links per card.
6. Legacy 116 MB `.mp4` videos and 40–65 MP Figma PNGs remained in `public/`, with `LightboxTrigger` bypassing `next/image`.
7. Child routes overrode `openGraph` without defining `twitter` or preserving `og:site_name`/`og:locale` under Next.js shallow metadata merging.

### 5. Recommended Technical Approach
- Follow **Section I (Batches 1 → 5)** strictly in order.
- Before modifying Next.js config/metadata code after upgrading `next`, consult `node_modules/next/dist/docs/` per `AGENTS.md`.
- Keep all pages statically prerendered (`○ Static` in `next build` output)—do NOT accidentally opt routes into dynamic SSR when adding `TampereHorizon` date-aware solar math (initialize safely for SSR and hydrate/compute current `Europe/Helsinki` date on client, avoiding hydration mismatches).
- Use real CSS/token fixes rather than one-off inline overrides.

### 6. Dependencies & Implementation Order
- Complete **Batch 1** (`next` upgrade + `tsconfig` + `next.config.ts`) before running typecheck/build verification for later batches.
- Complete **`PORT-FE-001`** (`@custom-variant dark` + `src/lib/theme.ts`) before **`PORT-DATA-001`** (`TampereHorizon`) and **`PORT-A11Y-001`** (`InteractiveCompare`).
- Complete **`PORT-PERF-001`** (image downsizing) before finalizing `LightboxTrigger` and `sizes` props (`PORT-PERF-002`).

### 7. Behaviour That Must Remain Unchanged
- Zero-FOUC theme initialization on first paint (`THEME_INIT_SCRIPT` in `layout.tsx`).
- Instant first paint with zero splash/entrance loader.
- All 22 routes prerendered as static content (`/` + 8 case studies + 9 OG images + `/sitemap.xml` + `/_not-found`).
- Zero console errors and zero document horizontal overflow at `1440×900`, `768×1024`, and `375×812`.
- `prefers-reduced-motion: reduce` and `prefers-contrast: more` CSS support.
- All case-study copy, factual metrics, PDF downloads (`/garv-malik-cv.pdf`, `/garv-malik-thesis-eeg-adhd.pdf`), and external links.

### 8. Design-System Rules That Must Be Preserved
- Typography: `Newsreader` (`--font-display`), `Geist` (`--font-sans`), `Geist Mono` (`--font-mono` with `tabular-nums`).
- Palette foundations: Light gallery chalk (`#F7F7F4` / `#EFEFEB` / `#FFFFFF` with `#111215` ink and `#1D4ED8` accent) and Dark obsidian (`#0B0C0F` / `#121419` / `#161920` with `#F3F4F6` ink and `#60A5FA` accent)—adjusting only `--ink-muted` (light: `#5F646F`), `--selection-ink`, and broken component-level fills to satisfy WCAG 2.2 AA.
- Minimalist editorial aesthetic: no decorative pills/eyebrows/heavy drop shadows added to the Work filter bar or hero.

### 9. Edge Cases to Handle
- **Tampere (`61.5° N`) summer solstice (Jun 21):** Sun never drops below `-18°` (no astronomical night; continuous twilight between ~23:12 and ~03:42 EEST). Solar band builder must handle missing phases gracefully without `NaN`, negative flex weights, or empty tracks.
- **Tampere DST transitions (`Europe/Helsinki`, last Sunday of March / October):** 23-hour and 25-hour civil days must not break `00:00–24:00` slider mapping.
- **Cross-tab theme sync + `localStorage` disabled (private browsing / iframe):** `try/catch` around `localStorage` must remain intact.
- **Safari/macOS button click focus:** Returning focus on drawer/lightbox close must target an explicit `triggerRef` (not just `document.activeElement` before click).
- **Kajo Red Vision mobile asset:** If no portrait `weather-nightvision-mobile.jpg` exists in the Kajo repo, switch the Kajo Red Vision stage to an aspect-appropriate desktop mockup frame rather than stretching/cropping a landscape image into a phone bezel.

### 10. Required Tests
1. **Unit tests (Vitest):**
   - `solar.ts`: Tampere (`61.4978, 23.7610`) solar phases on Dec 21, Jun 21, Mar 20, Sep 22, verifying zero `"Polar night"` labels, band-to-label alignment (`<= 2 min` delta across `0..23.98`), and no `NaN` in midnight twilight.
   - `theme.ts`: theme toggle, `localStorage` fallback, and cross-tab `storage` event syncing `document.documentElement.dataset.theme`.
   - `metadata.ts`: verifies all 8 project pages produce unique `twitter:title`, `twitter:description`, `og:site_name`, and `og:locale`.
2. **E2E & Accessibility tests (Playwright + `@axe-core/playwright`):**
   - Zero `axe-core` WCAG 2.2 AA violations on `/` and all `/projects/*` routes in **both** light and dark themes.
   - Mobile (`375×812`) drawer: `role="dialog"`, `aria-modal="true"`, Tab reaches Close button, Escape closes & restores focus, background `<main>` is `inert`.
   - `InteractiveCompare` & `CityLoopScreens`: `ArrowRight`/`ArrowLeft`/`Home`/`End` keyboard switching + `role="tabpanel"` linkage + dark-mode contrast check.
   - `TampereHorizon`: bounding height `>= 24px`, band-to-label check, slider drag followed by header theme toggle stays synchronized.
   - `ProjectShowcase`: filter bar has `scrollHeight <= clientHeight` at `1440×900` and `375×812`; filtered cards maintain natural-to-rendered aspect ratio within 15%; 1 link per card.
   - `Lightbox`: Escape closes, `tallScroll` container is keyboard-focusable (`tabIndex="0"`), transferred image `< 1 MB`.

### 11. Objective Acceptance Criteria (Gate for V2 Approval)
- `npm audit --omit=dev` reports **0 Critical** and **0 High** vulnerabilities.
- `npm run lint`, `npm run typecheck`, `npm run build`, unit tests, and Playwright + `axe-core` suite all exit `0`.
- `public/` total size `< 15 MB` with zero unreferenced media files and zero images `> 2 MB` or `> 20 MP`.
- All 22 routes return expected status codes with baseline HTTP security headers and no `X-Powered-By`.
- Every `P1` and `P2` finding in this report (`PORT-SEC-001` through `PORT-UX-005`) is demonstrably verified fixed in live headless browser inspection across desktop (`1440×900`), tablet (`768×1024`), and mobile (`375×812`) in both light and dark modes.
