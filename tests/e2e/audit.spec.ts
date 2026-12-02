import { test, expect } from "@playwright/test"
import AxeBuilder from "@axe-core/playwright"

const ROUTES = [
  "/",
  "/projects/valo",
  "/projects/kajo",
  "/projects/talos",
  "/projects/mytown",
  "/projects/cityloop",
  "/projects/playpal",
  "/projects/noise-experiment",
  "/projects/eeg-adhd",
]

test.describe("Security headers & SEO metadata", () => {
  test("emits baseline security headers and omits X-Powered-By", async ({ request }) => {
    const res = await request.get("/")
    expect(res.status()).toBe(200)
    const headers = res.headers()
    expect(headers["x-powered-by"]).toBeUndefined()
    expect(headers["x-content-type-options"]).toBe("nosniff")
    expect(headers["x-frame-options"]).toBe("DENY")
    expect(headers["referrer-policy"]).toBe("strict-origin-when-cross-origin")
    expect(headers["permissions-policy"]).toContain("camera=()")
    expect(headers["content-security-policy"]).toContain("frame-ancestors 'none'")
  })

  test("case study pages emit project-specific twitter:title and og:site_name", async ({ request }) => {
    const res = await request.get("/projects/valo")
    const html = await res.text()
    expect(html).toContain('name="twitter:title" content="Valo · Garv Malik"')
    expect(html).toContain('property="og:site_name" content="Garv Malik"')
    expect(html).toContain('property="og:locale" content="en_US"')
  })
})

test.describe("Homepage UX, TampereHorizon, and ProjectShowcase", () => {
  test("TampereHorizon meets target size, never shows Polar night, and stays synced with header toggle", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1440, height: 900 })
    await page.goto("/")

    const slider = page.getByRole("slider")
    const box = await slider.boundingBox()
    expect(box).not.toBeNull()
    expect(box!.height).toBeGreaterThanOrEqual(24)

    // Press Home -> 00:00 (night / dark mode)
    await slider.focus()
    await page.keyboard.press("Home")
    await expect(page.locator("html")).toHaveAttribute("data-theme", "dark")
    const valueTextNight = await slider.getAttribute("aria-valuetext")
    expect(valueTextNight?.toLowerCase()).not.toContain("polar night")

    // Toggle theme via SiteHeader back to daylight -> slider reconciles to daytime (Daylight or Golden hour)
    await page.getByRole("button", { name: /switch to daylight mode/i }).click()
    await expect(page.locator("html")).toHaveAttribute("data-theme", "light")
    const valueTextDay = await slider.getAttribute("aria-valuetext")
    expect(valueTextDay).toMatch(/Daylight|Golden hour/)
  })

  test("TampereHorizon works accurately on winter solstice (Dec 21)", async ({ page }) => {
    await page.clock.install({ time: new Date("2026-12-21T10:30:00Z") })
    await page.setViewportSize({ width: 1440, height: 900 })
    await page.goto("/")

    const slider = page.getByRole("slider")
    await slider.focus()
    await page.keyboard.press("Home")
    await expect(page.locator("html")).toHaveAttribute("data-theme", "dark")

    await page.getByRole("button", { name: /switch to daylight mode/i }).click()
    await expect(page.locator("html")).toHaveAttribute("data-theme", "light")
    const valueText = await slider.getAttribute("aria-valuetext")
    expect(valueText).toMatch(/Daylight|Golden hour/)
  })

  test("Work filter bar has zero vertical scrollbar, 1 link per card, and handles rapid switching", async ({
    page,
  }) => {
    for (const vp of [
      { width: 1440, height: 900 },
      { width: 375, height: 812 },
    ]) {
      await page.setViewportSize(vp)
      await page.goto("/")

      const overflowCheck = await page.evaluate(() => {
        const group = document.querySelector('[aria-label="Filter work"]') as HTMLElement
        return {
          scrollHeight: group.scrollHeight,
          clientHeight: group.clientHeight,
          docOverflow: document.documentElement.scrollWidth > window.innerWidth,
        }
      })
      expect(overflowCheck.scrollHeight).toBeLessThanOrEqual(overflowCheck.clientHeight + 1)
      expect(overflowCheck.docOverflow).toBe(false)
    }

    await page.setViewportSize({ width: 1440, height: 900 })
    await page.goto("/")
    expect(await page.locator("#work article a").count()).toBe(8)

    // Rapid filter switching never gets stuck
    await page.getByRole("button", { name: /Live software/i }).click()
    await page.getByRole("button", { name: /Design systems/i }).click()
    await page.getByRole("button", { name: /^All/i }).click()
    await expect(page.locator("#work article a")).toHaveCount(8)

    // Toggle Kajo Red vision without navigating
    await page.getByRole("button", { name: "Red vision" }).click()
    await expect(page).toHaveURL(/\/$/)
    await expect(page.locator('img[alt*="red night-vision mode"]')).toBeVisible()

    // Switch to Index ledger view, verify 8 scannable rows + hover preview without horizontal overflow
    await page.getByRole("button", { name: "index", exact: true }).click()
    await expect(page.locator("#work article a")).toHaveCount(8)
    const kajoRow = page.locator("#work article", { hasText: "Kajo" }).first()
    await kajoRow.hover()
    const preview = page.getByTestId("index-hover-preview")
    await expect(preview).toBeVisible()
    await expect(preview).toContainText("Kajo")
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)
    ).toBe(true)
    await page.getByRole("button", { name: "gallery", exact: true }).click()

    // Pure typographic wordmark (no <svg> icon inside brand link) & full-width scroll-frosted header
    await page.evaluate(() => window.scrollTo(0, 0))
    const banner = page.getByRole("banner")
    const brandLink = banner.locator('a[href="/"]')
    await expect(brandLink).toHaveText("Garv Malik")
    expect(await brandLink.locator("svg").count()).toBe(0)
    await expect(banner).toHaveAttribute("data-frosted", "false")

    // Verify Noise interactive buttons >= 28px height
    const loudBtn = page.getByRole("button", { name: "Loud", exact: true })
    await loudBtn.scrollIntoViewIfNeeded()
    const loudBox = await loudBtn.boundingBox()
    expect(loudBox).not.toBeNull()
    expect(loudBox!.height).toBeGreaterThanOrEqual(28)

    // When scrolled well past hero: header becomes frosted & hero canvas pauses rAF
    await page.evaluate(() => window.scrollTo(0, 2600))
    await page.waitForTimeout(300)
    await expect(banner).toHaveAttribute("data-frosted", "true")
    await expect(
      page.locator('section[aria-label="Introduction"] canvas')
    ).toHaveAttribute("data-animating", "false")
  })
})

test.describe("Retina Lightbox, ChapterRail, Interactive Tabs & Mobile Drawer", () => {
  test("Retina Lightbox scales images large, marks main inert, mounts single dialog, and causes zero >=400 responses", async ({
    browser,
  }) => {
    const context = await browser.newContext({
      viewport: { width: 1440, height: 900 },
      deviceScaleFactor: 2,
    })
    const page = await context.newPage()
    const badResponses: string[] = []
    page.on("response", (res) => {
      if (res.status() >= 400) badResponses.push(`${res.status()} ${res.url()}`)
    })

    await page.goto("/projects/valo")
    // Reading progress bar sits flush at bottom edge of full-width sticky header
    const rp = page.locator(".reading-progress")
    await expect(rp).toHaveCount(1)
    const headerBox = await page.getByRole("banner").boundingBox()
    const rpBox = await rp.boundingBox()
    expect(headerBox).not.toBeNull()
    expect(rpBox).not.toBeNull()
    expect(Math.abs((rpBox!.y + rpBox!.height) - (headerBox!.y + headerBox!.height))).toBeLessThanOrEqual(2)

    const inlineTrigger = page.getByRole("button", {
      name: /Inspect larger image: Valo day view for Tampere in light theme/i,
    })
    await inlineTrigger.click()

    const dialog = page.getByRole("dialog")
    await expect(dialog).toBeVisible()
    expect(await page.locator('[role="dialog"]').count()).toBe(1)
    await expect(page.locator("#main-content")).toHaveAttribute("inert", "")

    const img = dialog.locator("img")
    await expect(img).toBeVisible()
    await expect.poll(async () => img.evaluate((el: HTMLImageElement) => el.naturalWidth)).toBeGreaterThan(0)
    const box = await img.boundingBox()
    expect(box).not.toBeNull()
    expect(box!.width).toBeGreaterThanOrEqual(800)

    await page.keyboard.press("Escape")
    await expect(page.locator("#main-content")).not.toHaveAttribute("inert", "")
    expect(badResponses).toEqual([])
    await context.close()
  })

  test("ChapterRail anchor clicks keep the clicked chapter active after smooth scroll settles", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1440, height: 900 })
    await page.goto("/projects/talos")

    const handoffLink = page
      .getByRole("navigation", { name: "Case study sections" })
      .getByRole("link", { name: "The QR handoff pivot" })
    await handoffLink.click()
    await page.waitForTimeout(800)
    await expect(handoffLink).toHaveAttribute("aria-current", "location")

    const lessonsLink = page
      .getByRole("navigation", { name: "Case study sections" })
      .getByRole("link", { name: /What broke/i })
    await lessonsLink.click()
    await page.waitForTimeout(800)
    await expect(lessonsLink).toHaveAttribute("aria-current", "location")
  })

  test("InteractiveCompare supports WAI-ARIA arrow keys and tabpanel linkage", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1440, height: 900 })
    await page.goto("/projects/valo")

    const firstTab = page.getByRole("tab", { name: "Day timeline (Light)" })
    await firstTab.focus()
    await page.keyboard.press("ArrowRight")

    const secondTab = page.getByRole("tab", { name: "Day timeline (Dark)" })
    await expect(secondTab).toHaveAttribute("aria-selected", "true")
    await expect(secondTab).toBeFocused()
    await expect(page.getByRole("tabpanel")).toBeVisible()
  })

  test("Mobile navigation drawer exposes dialog role only when open, reachable Close button, inert main, and focus restoration", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 375, height: 812 })
    await page.goto("/")
    expect(await page.locator('[role="dialog"]').count()).toBe(0)

    const openBtn = page.getByRole("button", { name: "Open menu" })
    await openBtn.click()

    const dialog = page.locator("#mobile-nav-drawer")
    await expect(dialog).toHaveAttribute("role", "dialog")
    await expect(dialog).toHaveAttribute("aria-modal", "true")
    await expect(page.locator("#main-content")).toHaveAttribute("inert", "")

    const closeBtn = dialog.getByRole("button", { name: "Close menu" })
    await expect(closeBtn).toBeFocused()

    await page.keyboard.press("Escape")
    await expect(page.locator("#main-content")).not.toHaveAttribute("inert", "")
    await expect(openBtn).toBeFocused()
    expect(await page.locator('[role="dialog"]').count()).toBe(0)
  })

  test("CityLoop tallScroll lightbox is keyboard focusable and closes on Escape", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1440, height: 900 })
    await page.goto("/projects/cityloop")

    await page.getByRole("button", { name: /Inspect larger image: CityLoop Moodcast Home/i }).click()
    const scrollRegion = page.getByRole("region", { name: /Scrollable full view/i })
    await expect(scrollRegion).toBeVisible()
    await expect(scrollRegion).toHaveAttribute("tabindex", "0")

    await page.keyboard.press("Escape")
    await expect(scrollRegion).toHaveCount(0)
  })
})

test.describe("WCAG 2.2 AA axe-core sweep (Light & Dark)", () => {
  for (const route of ROUTES) {
    test(`${route} has zero axe-core WCAG 2.2 AA violations in light and dark mode`, async ({
      page,
    }) => {
      await page.emulateMedia({ reducedMotion: "reduce" })
      await page.setViewportSize({ width: 1440, height: 900 })
      await page.goto(route)

      for (const theme of ["light", "dark"] as const) {
        await page.evaluate((t) => {
          document.documentElement.dataset.theme = t
          localStorage.setItem("gm-theme", t)
          window.dispatchEvent(new Event("gm-theme-change"))
          document.querySelectorAll("[data-reveal='pending']").forEach((el) => {
            el.setAttribute("data-reveal", "shown")
          })
        }, theme)
        await page.waitForTimeout(450)

        const results = await new AxeBuilder({ page })
          .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
          .analyze()

        expect(
          results.violations,
          `${route} (${theme}) axe violations:\n${JSON.stringify(results.violations, null, 2)}`
        ).toEqual([])
      }
    })
  }
})
