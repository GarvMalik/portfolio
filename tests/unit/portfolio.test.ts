import fs from "fs"
import path from "path"
import { describe, expect, it } from "vitest"
import {
  buildTampereSolarSchedule,
  describeTampereHour,
  getElevationAtHour,
} from "@/lib/solar"
import { buildCaseStudyMetadata } from "@/lib/metadata"
import { PROJECTS } from "@/data/projects"

describe("Tampere solar horizon math (61.5° N)", () => {
  const DATES = [
    "2026-12-21", // Winter solstice
    "2026-06-21", // Summer solstice (continuous twilight, zero astronomical night)
    "2026-03-20", // Spring equinox
    "2026-09-22", // Autumn equinox
    "2026-03-29", // EU DST spring forward
    "2026-10-25", // EU DST fall back
  ]

  it("never labels Tampere (61.5° N) as Polar night on any date or hour", () => {
    for (const dateKey of DATES) {
      const schedule = buildTampereSolarSchedule(dateKey)
      expect(schedule.bands.length).toBeGreaterThan(0)
      for (const band of schedule.bands) {
        expect(band.label.toLowerCase()).not.toContain("polar night")
        expect(Number.isNaN(band.flex)).toBe(false)
        expect(band.flex).toBeGreaterThan(0)
      }
      for (let h = 0; h < 24; h += 0.25) {
        const desc = describeTampereHour(schedule, h)
        expect(desc.phase.toLowerCase()).not.toContain("polar night")
      }
    }
  })

  it("keeps visual bands and hour descriptions 100% aligned", () => {
    for (const dateKey of DATES) {
      const schedule = buildTampereSolarSchedule(dateKey)
      const totalFlex = schedule.bands.reduce((acc, b) => acc + b.flex, 0)
      expect(totalFlex).toBe(288)
      for (const band of schedule.bands) {
        const mid = (band.startHour + band.endHour) / 2
        const desc = describeTampereHour(schedule, mid)
        expect(desc.phaseId).toBe(band.id)
        expect(desc.phase).toBe(band.label)
        expect(desc.isDay).toBe(band.isDay)
      }
    }
  })

  it("handles summer solstice continuous twilight cleanly and winter solstice ~5h daylight", () => {
    const summer = buildTampereSolarSchedule("2026-06-21")
    const hasAstroNightInSummer = summer.bands.some((b) => b.id === "night")
    expect(hasAstroNightInSummer).toBe(false)
    expect(summer.utcOffsetHours).toBe(3)

    const winter = buildTampereSolarSchedule("2026-12-21")
    const sunAboveHorizonHours = winter.bands
      .filter((b) => b.isDay)
      .reduce((acc, b) => acc + (b.endHour - b.startHour), 0)
    expect(sunAboveHorizonHours).toBeGreaterThanOrEqual(4.5)
    expect(sunAboveHorizonHours).toBeLessThanOrEqual(6.0)
    expect(winter.utcOffsetHours).toBe(2)
  })

  it("samples 49 finite solar elevation points across solstices and equinoxes", () => {
    for (const dateKey of DATES) {
      const schedule = buildTampereSolarSchedule(dateKey)
      expect(schedule.elevationSamples.length).toBe(49)
      for (const sample of schedule.elevationSamples) {
        expect(Number.isFinite(sample.elevation)).toBe(true)
        expect(sample.elevation).toBeGreaterThanOrEqual(-90)
        expect(sample.elevation).toBeLessThanOrEqual(90)
      }
      const noonElev = getElevationAtHour(schedule, 12.25)
      expect(Number.isFinite(noonElev)).toBe(true)
    }
  })
})

describe("Centralized case study metadata", () => {
  it("generates unique twitter and Open Graph metadata with siteName and locale for all 8 projects", () => {
    const seenTitles = new Set<string>()
    for (const project of PROJECTS) {
      const meta = buildCaseStudyMetadata(project.slug, {
        title: `${project.title} Case Study`,
        description: project.headline,
        ogDescription: project.byline,
      })
      const og = meta.openGraph as Record<string, unknown>
      const tw = meta.twitter as Record<string, unknown>
      expect(og.siteName).toBe("Garv Malik")
      expect(og.locale).toBe("en_US")
      expect(tw.title).toBe(`${project.title} · Garv Malik`)
      expect(tw.description).toBe(project.byline)
      expect(seenTitles.has(String(tw.title))).toBe(false)
      seenTitles.add(String(tw.title))
    }
  })
})

describe("Public asset budget", () => {
  it("keeps public/ under 15 MB and every image under 1.5 MB", () => {
    const pubDir = path.resolve(process.cwd(), "public")
    const walk = (dir: string): string[] => {
      const out: string[] = []
      for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
        const full = path.join(dir, entry.name)
        if (entry.isDirectory()) out.push(...walk(full))
        else out.push(full)
      }
      return out
    }
    const files = walk(pubDir)
    let totalBytes = 0
    for (const file of files) {
      const size = fs.statSync(file).size
      totalBytes += size
      if (/\.(png|jpe?g|webp|avif)$/i.test(file)) {
        expect(size, `Oversized image: ${file}`).toBeLessThanOrEqual(1.5 * 1024 * 1024)
      }
    }
    expect(totalBytes).toBeLessThan(15 * 1024 * 1024)
  })
})
