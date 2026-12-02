export const TAMPERE_LAT = 61.4978
export const TAMPERE_LON = 23.761
export const TAMPERE_TIMEZONE = "Europe/Helsinki"

export type SkyPhaseId = "night" | "deep-twilight" | "blue-twilight" | "golden" | "daylight"

export interface SkyBand {
  id: SkyPhaseId
  label: string
  color: string
  isDay: boolean
  startHour: number
  endHour: number
  flex: number
}

export interface ElevationSample {
  hour: number
  elevation: number
  phaseId: SkyPhaseId
}

export interface TampereSolarSchedule {
  dateKey: string
  utcOffsetHours: number
  bands: SkyBand[]
  elevationSamples: ElevationSample[]
  dayHour: number
  nightHour: number
}

const PHASE_META: Record<
  SkyPhaseId,
  { label: string; color: string; isDay: boolean }
> = {
  night: { label: "Night", color: "#111625", isDay: false },
  "deep-twilight": { label: "Deep twilight", color: "#212B4A", isDay: false },
  "blue-twilight": { label: "Blue twilight", color: "#3B5284", isDay: false },
  golden: { label: "Golden hour", color: "#DFA03A", isDay: true },
  daylight: { label: "Daylight", color: "#F2E7CE", isDay: true },
}

function degToRad(d: number): number {
  return (d * Math.PI) / 180
}

function radToDeg(r: number): number {
  return (r * 180) / Math.PI
}

/**
 * Computes the UTC offset in hours (2 for EET, 3 for EEST) for a given calendar
 * date in Europe/Helsinki at local noon, avoiding DST boundary ambiguity.
 */
export function getHelsinkiUtcOffsetHours(year: number, month: number, day: number): number {
  const probeUtc = new Date(Date.UTC(year, month - 1, day, 10, 0, 0))
  try {
    const parts = new Intl.DateTimeFormat("en-GB", {
      timeZone: TAMPERE_TIMEZONE,
      timeZoneName: "shortOffset",
    }).formatToParts(probeUtc)
    const tzPart = parts.find((p) => p.type === "timeZoneName")?.value ?? ""
    const match = tzPart.match(/GMT([+-]\d{1,2})(?::(\d{2}))?/)
    if (match) {
      const hrs = Number(match[1])
      const mins = match[2] ? Number(match[2]) : 0
      return hrs + (hrs >= 0 ? mins / 60 : -mins / 60)
    }
  } catch {
    // Fallback below
  }

  // Fallback EU DST rule: last Sunday of March to last Sunday of October
  const lastSunday = (m: number) => {
    const d = new Date(Date.UTC(year, m, 0))
    return d.getUTCDate() - d.getUTCDay()
  }
  const dstStart = Date.UTC(year, 2, lastSunday(3), 1, 0, 0)
  const dstEnd = Date.UTC(year, 9, lastSunday(10), 1, 0, 0)
  const ts = probeUtc.getTime()
  return ts >= dstStart && ts < dstEnd ? 3 : 2
}

/**
 * Returns the current YYYY-MM-DD calendar date in Europe/Helsinki.
 */
export function getHelsinkiDateKey(now: Date = new Date()): string {
  try {
    const parts = new Intl.DateTimeFormat("en-CA", {
      timeZone: TAMPERE_TIMEZONE,
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
    }).formatToParts(now)
    const y = parts.find((p) => p.type === "year")?.value
    const m = parts.find((p) => p.type === "month")?.value
    const d = parts.find((p) => p.type === "day")?.value
    if (y && m && d) return `${y}-${m}-${d}`
  } catch {
    // Fallback below
  }
  const iso = now.toISOString().slice(0, 10)
  return iso
}

/**
 * Returns the current local fractional hour (0..23.98) in Europe/Helsinki.
 */
export function getHelsinkiNowHour(now: Date = new Date()): number {
  try {
    const parts = new Intl.DateTimeFormat("en-GB", {
      timeZone: TAMPERE_TIMEZONE,
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
    }).formatToParts(now)
    const h = Number(parts.find((p) => p.type === "hour")?.value ?? "12") % 24
    const m = Number(parts.find((p) => p.type === "minute")?.value ?? "0")
    return Math.max(0, Math.min(23.98, h + m / 60))
  } catch {
    return 12.25
  }
}

/**
 * Standard NOAA solar elevation angle (in degrees) for a given UTC Date and coordinates.
 */
export function computeSolarElevationDeg(
  utcDate: Date,
  lat: number = TAMPERE_LAT,
  lon: number = TAMPERE_LON
): number {
  const jd = utcDate.getTime() / 86400000 + 2440587.5
  const jc = (jd - 2451545.0) / 36525.0

  const geomMeanLongSun = (280.46646 + jc * (36000.76983 + jc * 0.0003032)) % 360
  const geomMeanAnomSun = 357.52911 + jc * (35999.05029 - 0.0001537 * jc)
  const eccentEarthOrbit = 0.016708634 - jc * (0.000042037 + 0.0000001267 * jc)

  const sunEqOfCtr =
    Math.sin(degToRad(geomMeanAnomSun)) * (1.914602 - jc * (0.004817 + 0.000014 * jc)) +
    Math.sin(degToRad(2 * geomMeanAnomSun)) * (0.019993 - 0.000101 * jc) +
    Math.sin(degToRad(3 * geomMeanAnomSun)) * 0.000289

  const sunTrueLong = geomMeanLongSun + sunEqOfCtr
  const sunAppLong =
    sunTrueLong - 0.00569 - 0.00478 * Math.sin(degToRad(125.04 - 1934.136 * jc))

  const meanObliqEcliptic =
    23 + (26 + (21.448 - jc * (46.815 + jc * (0.00059 - jc * 0.001813))) / 60) / 60
  const obliqCorr =
    meanObliqEcliptic + 0.00256 * Math.cos(degToRad(125.04 - 1934.136 * jc))

  const sunDeclin = radToDeg(
    Math.asin(Math.sin(degToRad(obliqCorr)) * Math.sin(degToRad(sunAppLong)))
  )

  const varY = Math.tan(degToRad(obliqCorr / 2)) ** 2
  const eqOfTime =
    4 *
    radToDeg(
      varY * Math.sin(2 * degToRad(geomMeanLongSun)) -
        2 * eccentEarthOrbit * Math.sin(degToRad(geomMeanAnomSun)) +
        4 *
          eccentEarthOrbit *
          varY *
          Math.sin(degToRad(geomMeanAnomSun)) *
          Math.cos(2 * degToRad(geomMeanLongSun)) -
        0.5 * varY * varY * Math.sin(4 * degToRad(geomMeanLongSun)) -
        1.25 * eccentEarthOrbit * eccentEarthOrbit * Math.sin(2 * degToRad(geomMeanAnomSun))
    )

  const utcMinutes =
    utcDate.getUTCHours() * 60 +
    utcDate.getUTCMinutes() +
    utcDate.getUTCSeconds() / 60

  const trueSolarTime = (((utcMinutes + eqOfTime + 4 * lon) % 1440) + 1440) % 1440
  const hourAngle = trueSolarTime / 4 < 0 ? trueSolarTime / 4 + 180 : trueSolarTime / 4 - 180

  const sinAlt =
    Math.sin(degToRad(lat)) * Math.sin(degToRad(sunDeclin)) +
    Math.cos(degToRad(lat)) * Math.cos(degToRad(sunDeclin)) * Math.cos(degToRad(hourAngle))

  const clampedSin = Math.max(-1, Math.min(1, sinAlt))
  return radToDeg(Math.asin(clampedSin))
}

export function classifyElevation(elevationDeg: number): SkyPhaseId {
  if (elevationDeg > 6) return "daylight"
  if (elevationDeg > -0.833) return "golden"
  if (elevationDeg > -6) return "blue-twilight"
  if (elevationDeg > -18) return "deep-twilight"
  return "night"
}

/**
 * Builds a 24-hour contiguous solar band schedule for Tampere (61.5° N) on a
 * given YYYY-MM-DD date. Both the rendered colour bands and hour descriptions
 * derive from this single structure so visual boundaries always match labels.
 */
export function buildTampereSolarSchedule(dateKey: string): TampereSolarSchedule {
  const [yStr, mStr, dStr] = dateKey.split("-")
  const year = Number(yStr) || 2026
  const month = Number(mStr) || 12
  const day = Number(dStr) || 2
  const utcOffsetHours = getHelsinkiUtcOffsetHours(year, month, day)

  const STEP_MINUTES = 5
  const STEPS = (24 * 60) / STEP_MINUTES // 288 slices
  const midnightUtcMs = Date.UTC(year, month - 1, day, 0, 0, 0) - utcOffsetHours * 3600000

  const bands: SkyBand[] = []
  let maxElev = -90
  let dayHour = 12.5
  let minElev = 90
  let nightHour = 22.0

  for (let i = 0; i < STEPS; i++) {
    const startHour = (i * STEP_MINUTES) / 60
    const endHour = ((i + 1) * STEP_MINUTES) / 60
    const midHour = (startHour + endHour) / 2
    const sampleUtc = new Date(midnightUtcMs + midHour * 3600000)
    const elev = computeSolarElevationDeg(sampleUtc)
    const phaseId = classifyElevation(elev)

    if (elev > maxElev) {
      maxElev = elev
      dayHour = midHour
    }
    if (elev < minElev) {
      minElev = elev
      nightHour = midHour
    }

    const prev = bands[bands.length - 1]
    if (prev && prev.id === phaseId) {
      prev.endHour = endHour
      prev.flex += 1
    } else {
      const meta = PHASE_META[phaseId]
      bands.push({
        id: phaseId,
        label: meta.label,
        color: meta.color,
        isDay: meta.isDay,
        startHour,
        endHour,
        flex: 1,
      })
    }
  }

  const elevationSamples: ElevationSample[] = []
  for (let i = 0; i <= 48; i++) {
    const hour = i * 0.5
    const sampleUtc = new Date(midnightUtcMs + hour * 3600000)
    const elevation = computeSolarElevationDeg(sampleUtc)
    elevationSamples.push({
      hour,
      elevation,
      phaseId: classifyElevation(elevation),
    })
  }

  return {
    dateKey,
    utcOffsetHours,
    bands,
    elevationSamples,
    dayHour,
    nightHour,
  }
}

export function getElevationAtHour(
  schedule: TampereSolarSchedule,
  hourFloat: number
): number {
  const clamped = Math.max(0, Math.min(24, hourFloat))
  const samples = schedule.elevationSamples
  const idx = Math.min(samples.length - 2, Math.floor(clamped * 2))
  const a = samples[idx]
  const b = samples[idx + 1]
  const t = clamped * 2 - idx
  return a.elevation + (b.elevation - a.elevation) * t
}

export function describeTampereHour(
  schedule: TampereSolarSchedule,
  hourFloat: number
): {
  time: string
  phase: string
  phaseId: SkyPhaseId
  isDay: boolean
} {
  const clamped = Math.max(0, Math.min(23.98, hourFloat))
  const h = Math.floor(clamped)
  const m = Math.floor((clamped - h) * 60)
  const time = `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}`

  const band =
    schedule.bands.find((b) => clamped >= b.startHour && clamped < b.endHour) ??
    schedule.bands[schedule.bands.length - 1]

  return {
    time,
    phase: band.label,
    phaseId: band.id,
    isDay: band.isDay,
  }
}
