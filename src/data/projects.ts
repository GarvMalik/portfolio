export type ProjectCategory = "shipped" | "systems" | "research"

export interface ProjectEntry {
  slug: string
  title: string
  headline: string
  byline: string
  year: string
  timeline: string
  role: string
  context: string
  categories: ProjectCategory[]
  summary: string
  href: string
  liveUrl?: string
  repoUrl?: string
  figmaUrl?: string
  pdfUrl?: string
}

export const PROJECTS: ProjectEntry[] = [
  {
    slug: "valo",
    title: "Valo",
    headline:
      "Sun, moon, and forecast sky on one timeline for photographers, with every value labelled by how certain it is",
    byline: "Valo · Solo product design, 201-variable system & live PWA",
    year: "2026",
    timeline: "November 2026",
    role: "Solo designer and developer",
    context: "Personal shipped product",
    categories: ["shipped", "systems"],
    summary:
      "Overcast light ruins a wide landscape and flatters a portrait, yet most photo planners hide the forecast behind a single score. Valo aligns twilight phases, solar angles, and three cloud layers on one keyboard-accessible axis so photographers can read the sky for themselves.",
    href: "/projects/valo",
    liveUrl: "https://valo.garv-malik.workers.dev",
    repoUrl: "https://github.com/GarvMalik/Valo",
    figmaUrl:
      "https://www.figma.com/design/nEayVKui7mi2kyMDu7CS86/Valo-Design-System?node-id=0-1",
  },
  {
    slug: "kajo",
    title: "Kajo",
    headline:
      "An honest Northern Lights outlook for Finland, built for gloved hands and dark-adapted eyes",
    byline: "Kajo · Solo product design, backtested forecast & red night-vision system",
    year: "2026",
    timeline: "Nov to Dec 2026",
    role: "Solo designer and developer",
    context: "Personal shipped product",
    categories: ["shipped", "systems", "research"],
    summary:
      "A 40% aurora forecast built only from the planetary Kp index means nothing under solid Lapland cloud cover. Kajo evaluates geomagnetic activity, four weather models, and sky darkness separately, and flips every pixel red in one tap so a bright screen never ruins night vision.",
    href: "/projects/kajo",
    figmaUrl:
      "https://www.figma.com/design/WWlCwzVc9l3vmAXdhkktKU/Kajo-Design-System?node-id=2-7",
    repoUrl: "https://github.com/GarvMalik/kajo-aurora",
  },
  {
    slug: "talos",
    title: "Talos Care",
    headline:
      "Helping patients disclose sensitive symptoms privately before a 15-minute doctor's appointment",
    byline: "Talos Care · Conversational AI, voice UX & offline QR clinical handoff",
    year: "2026",
    timeline: "Jan to May 2026",
    role: "UX Engineer & System Architect",
    context: "Tampere University (HTI.560)",
    categories: ["shipped", "research"],
    summary:
      "Patients routinely hold back details about sexual health, mood, or substance use out of fear of judgement. Talos lets them speak or tap through a private pre-screening in ten languages, approve the intake summary line by line, and hand it to their clinician via an offline QR code with zero backend servers.",
    href: "/projects/talos",
    liveUrl: "https://garvmalik.github.io/talos-app",
    repoUrl: "https://github.com/GarvMalik/talos-app",
  },
  {
    slug: "mytown",
    title: "MyTown",
    headline:
      "Sequencing an international student's first four weeks of Finnish bureaucracy in the order tasks depend on each other",
    byline: "MyTown · Service design, co-creation & Figma component library",
    year: "2025",
    timeline: "Oct to Dec 2025",
    role: "Product & Service Designer",
    context: "Tampere University",
    categories: ["systems"],
    summary:
      "Moving to Finland means juggling DVV registration, a SIM plan, police ID, and bank authentication all in week one across Finnish-only portals. Co-created with newly arrived students, MyTown turns scattered errands into a clear dependency roadmap.",
    href: "/projects/mytown",
  },
  {
    slug: "cityloop",
    title: "CityLoop",
    headline:
      "Matching rainy Tampere evenings with local saunas, museums, and small gigs instead of deep filter menus",
    byline: "CityLoop · Mobile UX/UI & heuristic evaluation",
    year: "2025",
    timeline: "Oct to Dec 2025",
    role: "UI/UX Designer",
    context: "Tampere University",
    categories: ["systems"],
    summary:
      "People rarely open a local guide with a search query ready. CityLoop reads live weather, time of day, and crowd levels in Tampere so spontaneous plans take seconds rather than four open browser tabs.",
    href: "/projects/cityloop",
  },
  {
    slug: "playpal",
    title: "PlayPal",
    headline:
      "Matching recreational sports partners by skill tier and booking local courts in one sheet",
    byline: "PlayPal · Component-first design system & mobile flows",
    year: "2025",
    timeline: "Oct to Dec 2025",
    role: "UI/UX Designer",
    context: "Tampere University",
    categories: ["systems"],
    summary:
      "Casual games fall apart across dormant group chats and separate municipal court websites. PlayPal pairs upfront skill tiers with integrated venue booking.",
    href: "/projects/playpal",
  },
  {
    slug: "noise-experiment",
    title: "Noise & Reaction Time",
    headline:
      "Loud traffic noise changed reaction speed by only 6 ms, yet made participants feel significantly less focused",
    byline: "HTI.350 Lab Study · E-Prime 3.0, Chronos hardware & SPSS",
    year: "2025",
    timeline: "Autumn 2025",
    role: "Researcher & Co-Author",
    context: "Tampere University",
    categories: ["research"],
    summary:
      "A controlled within-subjects experiment across 720 recorded trials showing why raw task speed misses subjective cognitive strain.",
    href: "/projects/noise-experiment",
  },
  {
    slug: "eeg-adhd",
    title: "EEG ADHD Classification",
    headline:
      "Detecting childhood ADHD at 98.53% accuracy from raw 19-channel brainwave recordings",
    byline: "B.Tech CS Thesis · Python, MNE, LightGBM & 5-block 1D CNN",
    year: "2024",
    timeline: "Mar to Jul 2024",
    role: "Sole Researcher & Author",
    context: "BML Munjal University",
    categories: ["research"],
    summary:
      "Benchmarked seven classical classifiers across six scalers against an end-to-end 1D convolutional network on EEG signals from 121 children.",
    href: "/projects/eeg-adhd",
    pdfUrl: "/garv-malik-thesis-eeg-adhd.pdf",
  },
]

export function getProjectBySlug(slug: string): ProjectEntry {
  const found = PROJECTS.find((p) => p.slug === slug)
  if (!found) throw new Error(`Unknown project slug: ${slug}`)
  return found
}

export function getAdjacentProjects(slug: string): {
  prev: ProjectEntry
  next: ProjectEntry
} {
  const idx = PROJECTS.findIndex((p) => p.slug === slug)
  const prevIdx = (idx - 1 + PROJECTS.length) % PROJECTS.length
  const nextIdx = (idx + 1) % PROJECTS.length
  return {
    prev: PROJECTS[prevIdx],
    next: PROJECTS[nextIdx],
  }
}

export const EXPERIENCE = [
  {
    period: "2025 to Present",
    role: "M.Sc. in Human-Technology Interaction",
    org: "Tampere University, Finland",
    detail:
      "Studio and research work across conversational AI, experimental HCI lab studies, service design, and accessibility.",
  },
  {
    period: "Nov 2024 to Mar 2025",
    role: "UI/UX Design Intern",
    org: "Wachatty",
    detail:
      "Defined UI architecture for two new service verticals alongside the Lead Designer, shipped high-fidelity web flows for engineering handoff, and built pitch presentation systems.",
  },
  {
    period: "Feb to Jul 2024",
    role: "Undergraduate ML Researcher",
    org: "BML Munjal University",
    detail:
      "Built an EEG signal preprocessing and deep learning pipeline in Python under Dr. Devanjali Relan to classify childhood ADHD across 121 clinical recordings.",
  },
  {
    period: "2020 to 2024",
    role: "B.Tech in Computer Science",
    org: "BML Munjal University",
    detail:
      "Software engineering, data structures, and statistical learning.",
  },
]

export const SOCIAL_LINKS = [
  { label: "LinkedIn", href: "https://linkedin.com/in/thegarvmalik" },
  { label: "GitHub", href: "https://github.com/garvmalik" },
  { label: "Behance", href: "https://www.behance.net/garvmalik" },
]
