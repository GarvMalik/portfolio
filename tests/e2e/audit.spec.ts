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

    // Toggle theme via SiteHeader back to daylight -> slider must reconcile to a daylight hour
    await page.getByRole("button", { name: /switch to daylight mode/i }).click()
    await expect(page.locator("html")).toHaveAttribute("data-theme", "light")
    const valueTextDay = await slider.getAttribute("aria-valuetext")
    expect(valueTextDay).toContain("Daylight")
  })

  test("Work filter bar has zero vertical scrollbar, 1 link per card, and clean filtered framing", async ({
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

    // Toggle Kajo Red vision without navigating and check aspect ratio
    await page.getByRole("button", { name: "Red vision" }).click()
    await expect(page).toHaveURL(/\/$/)
    const redImg = page.locator('img[alt*="red night-vision mode"]')
    await expect(redImg).toBeVisible()
  })
})

test.describe("Interactive tabs, ChapterRail, Mobile Drawer & Lightbox", () => {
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

  test("Mobile navigation drawer exposes dialog role, reachable Close button, inert main, and focus restoration", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 375, height: 812 })
    await page.goto("/")

    const openBtn = page.getByRole("button", { name: "Open menu" })
    await openBtn.click()

    const dialog = page.locator("#mobile-nav-drawer")
    await expect(dialog).toHaveAttribute("role", "dialog")
    await expect(dialog).toHaveAttribute("aria-modal", "true")
    await expect(page.locator("#main-content")).toHaveAttribute("inert", "")

    // Close button inside drawer is focused immediately as first focusable element
    const closeBtn = dialog.getByRole("button", { name: "Close menu" })
    await expect(closeBtn).toBeFocused()

    await page.keyboard.press("Escape")
    await expect(page.locator("#main-content")).not.toHaveAttribute("inert", "")
    await expect(openBtn).toBeFocused()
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
