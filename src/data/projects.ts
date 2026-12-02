export type ProjectCategory = "product" | "systems" | "research"

export interface ProjectEntry {
  slug: string
  index: string
  title: string
  shortTitle: string
  subtitle: string
  year: string
  timeline: string
  role: string
  context: string
  categories: ProjectCategory[]
  disciplineLabel: string
  summary: string
  hook: string
  tags: string[]
  href: string
  liveUrl?: string
  repoUrl?: string
  figmaUrl?: string
  pdfUrl?: string
}

export const PROJECTS: ProjectEntry[] = [
  {
    slug: "valo",
    index: "01",
    title: "Valo",
    shortTitle: "Valo",
    subtitle: "Light and weather planning for photographers — without a black-box score",
    year: "2026",
    timeline: "Nov 2026",
    role: "Solo: Research, UX/UI, Design System & Build",
    context: "Personal Shipped Product · Cloudflare Workers PWA",
    categories: ["product", "systems"],
    disciplineLabel: "Product Design · 201-Var Design System · Live PWA",
    summary:
      "Overcast sky ruins a landscape shoot and flatters a portrait — yet most photo-planning apps mash the sky into one opaque 'photo score'. Valo puts sun, moon, twilight phases, and three cloud layers on one keyboard-accessible timeline, labelling every figure by how certain it actually is (Calculated, Forecast, Estimate, or Interpretation).",
    hook: "201 Figma variables · 72/72 AA contrast pairs · React 19 + Astronomy Engine",
    tags: ["Product Design", "Design System", "WCAG 2.2 AA", "React 19"],
    href: "/projects/valo",
    liveUrl: "https://valo.garv-malik.workers.dev",
    repoUrl: "https://github.com/GarvMalik/Valo",
    figmaUrl: "https://www.figma.com/design/nEayVKui7mi2kyMDu7CS86/Valo-Design-System?node-id=0-1",
  },
  {
    slug: "kajo",
    index: "02",
    title: "Kajo",
    shortTitle: "Kajo",
    subtitle: "An honest Northern Lights and viewing-weather outlook for Finland",
    year: "2026",
    timeline: "Nov – Dec 2026",
    role: "Solo: Product Design, Design System & Front-End",
    context: "Personal Shipped Product · Multi-Model Forecast Engine",
    categories: ["product", "systems", "research"],
    disciplineLabel: "Product Design · 217-Var Night-Vision System · Backtested Forecast",
    summary:
      "A '40% aurora chance' built solely from the global Kp index means very little under 98% Lapland cloud cover. Kajo answers three separate questions — geomagnetic activity, cloud cover across four weather models, and sky darkness — in a five-step outlook built for gloved hands and dark-adapted eyes, complete with a one-switch red Night-Vision mode.",
    hook: "217 Figma variables · 1,420-hour Finnish cloud backtest · Red Night-Vision mode",
    tags: ["Data Visualisation", "Design System", "Night-Vision UX", "TypeScript"],
    href: "/projects/kajo",
    figmaUrl: "https://www.figma.com/design/WWlCwzVc9l3vmAXdhkktKU/Kajo-Design-System?node-id=2-7",
    repoUrl: "https://github.com/GarvMalik/kajo-aurora",
  },
  {
    slug: "talos",
    index: "03",
    title: "Talos Care",
    shortTitle: "Talos Care",
    subtitle: "Pre-appointment voice & chat screening for sensitive symptoms",
    year: "2026",
    timeline: "Jan – May 2026",
    role: "UX Engineer & System Architect",
    context: "HTI.560 Conversational AI · Tampere University",
    categories: ["product", "research"],
    disciplineLabel: "Conversational AI · Voice UX · Live Web App",
    summary:
      "Patients routinely hold back symptoms around mental health, sexual health, or substance use because they worry a clinician will judge them. Talos lets them talk or tap through a private pre-screening before the appointment, then hands the doctor a scannable QR summary — with zero backend servers ever touching patient data.",
    hook: "Shipped browser app in 10 languages · Groq Llama-4-Scout + Web Speech API",
    tags: ["Conversational UX", "Voice Interface", "Groq API", "Zero-Backend Privacy"],
    href: "/projects/talos",
    liveUrl: "https://garvmalik.github.io/talos-app",
    repoUrl: "https://github.com/GarvMalik/talos-app",
  },
  {
    slug: "cityloop",
    index: "04",
    title: "CityLoop",
    shortTitle: "CityLoop",
    subtitle: "Weather- and mood-aware local discovery for Tampere",
    year: "2025",
    timeline: "Oct – Dec 2025",
    role: "UI/UX Designer",
    context: "Academic Project · Tampere University",
    categories: ["product"],
    disciplineLabel: "Mobile Product · Interaction Design",
    summary:
      "Most city guides assume you already know what you are looking for. CityLoop starts from what is actually happening outside — 12°C and raining on a Tuesday evening — and pairs local saunas, museums, gig listings, and cafés with how much energy you have left.",
    hook: "15+ high-fidelity screens · Heuristic evaluation & cognitive walkthroughs",
    tags: ["Mobile UX/UI", "Context-Aware Design", "Heuristic Evaluation", "WCAG 2.2"],
    href: "/projects/cityloop",
  },
  {
    slug: "mytown",
    index: "05",
    title: "MyTown",
    shortTitle: "MyTown",
    subtitle: "First-month relocation guide for international students in Finland",
    year: "2025",
    timeline: "Oct – Dec 2025",
    role: "Product & Service Designer",
    context: "Group Service Design Project · Tampere University",
    categories: ["product", "systems"],
    disciplineLabel: "Service Design · Co-Creation · Design System",
    summary:
      "Landing in Finland means untangling DVV registration, police ID, bank authentication, SIM plans, and transit cards all in week one — mostly across Finnish-only portals and scattered Telegram chats. Co-created with newly arrived students, MyTown puts those errands in the order they actually depend on each other.",
    hook: "Co-creation workshop + full Figma token & component system",
    tags: ["Service Design", "Co-Creation", "Information Architecture", "Design System"],
    href: "/projects/mytown",
  },
  {
    slug: "playpal",
    index: "06",
    title: "PlayPal",
    shortTitle: "PlayPal",
    subtitle: "Finding pickup sports partners and booking courts in one flow",
    year: "2025",
    timeline: "Oct – Dec 2025",
    role: "UI/UX Designer",
    context: "Academic Project · Tampere University",
    categories: ["product", "systems"],
    disciplineLabel: "Design System · Mobile Interaction",
    summary:
      "People rarely stop playing badminton or football because they lose interest — they stop because coordinating six strangers on WhatsApp and booking a court on a separate site takes twenty messages. PlayPal matches players by skill tier and folds venue booking directly into game setup.",
    hook: "Component-first Figma library · Unified player matching & court booking",
    tags: ["Design Systems", "Interaction Design", "Mobile App", "User Flows"],
    href: "/projects/playpal",
  },
  {
    slug: "noise-experiment",
    index: "07",
    title: "Noise & Reaction Time",
    shortTitle: "Noise Study",
    subtitle: "Controlled lab study on traffic noise, motor speed, and perceived focus",
    year: "2025",
    timeline: "HTI.350 · Tampere University",
    role: "Researcher & Co-Author",
    context: "HTI.350 Experimental Research · With Dilara Albayrak & Heejin Kang",
    categories: ["research"],
    disciplineLabel: "Experimental HCI · Quantitative Lab Study",
    summary:
      "We tested whether ambient traffic noise slows down button-press reaction times across silent (<40 dB), moderate (40–60 dB), and loud (60–80 dB) conditions. Objective speed barely moved (6 ms gap, p = .687), yet participants felt significantly less focused in loud noise (p = .020) — a sharp lesson in why task metrics alone miss half the user experience.",
    hook: "90 trials per participant · E-Prime 3.0, Chronos & SPSS analysis",
    tags: ["Controlled Experiment", "E-Prime 3.0", "SPSS", "Within-Subjects"],
    href: "/projects/noise-experiment",
  },
  {
    slug: "eeg-adhd",
    index: "08",
    title: "EEG ADHD Classification",
    shortTitle: "EEG ADHD Thesis",
    subtitle: "Detecting childhood ADHD from 19-channel brainwave recordings",
    year: "2024",
    timeline: "Mar – Jul 2024",
    role: "Sole Researcher & Author",
    context: "B.Tech CS Final Thesis · BML Munjal University",
    categories: ["research"],
    disciplineLabel: "Machine Learning · Signal Processing Thesis",
    summary:
      "ADHD diagnosis still relies heavily on subjective parent and teacher checklists. For my undergraduate computer science thesis, I built an MNE preprocessing pipeline on 19-channel EEG data from 121 children, benchmarked seven classical classifiers across six scalers, and trained a 5-block 1D CNN directly on raw signal segments to reach 98.53% cross-validated accuracy.",
    hook: "121-child EEG dataset · 98.53% 10-fold CV accuracy with 1D CNN",
    tags: ["Deep Learning (CNN)", "EEG / MNE-Python", "LightGBM & XGBoost", "B.Tech Thesis"],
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
    period: "Aug 2025 – Present",
    role: "M.Sc. in Human-Technology Interaction",
    org: "Tampere University, Finland",
    detail:
      "Graduate coursework and studio projects across conversational AI, experimental HCI research, service design, and accessibility.",
  },
  {
    period: "Nov 2024 – Mar 2025",
    role: "UI/UX Design Intern",
    org: "Wachatty",
    detail:
      "Worked alongside the Lead Designer to structure UI across two new service verticals, ship high-fidelity web flows for faster developer handoff, and build pitch and stakeholder presentation systems.",
  },
  {
    period: "Feb – Jul 2024",
    role: "Undergraduate ML Researcher",
    org: "BML Munjal University (Supervised by Dr. Devanjali Relan)",
    detail:
      "Designed an end-to-end EEG signal processing and classification pipeline in Python (MNE, LightGBM, 1D CNN) for childhood ADHD detection.",
  },
  {
    period: "Sep 2020 – Aug 2024",
    role: "B.Tech in Computer Science",
    org: "BML Munjal University",
    detail:
      "Software engineering, data structures, statistical modelling, and machine learning — the technical grounding behind how I prototype and work with engineers.",
  },
]

export const CAPABILITIES = [
  {
    group: "Product & Interaction",
    items: [
      "Interaction & flow architecture",
      "Token-bound Figma design systems",
      "Information architecture & sitemaps",
      "Interactive prototyping (Figma & React)",
      "WCAG 2.2 AA & axe-core verification",
    ],
  },
  {
    group: "Research & Evaluation",
    items: [
      "Semi-structured interviews & co-creation",
      "Heuristic evaluation & walkthroughs",
      "Usability testing & journey mapping",
      "Controlled lab studies (E-Prime, SPSS)",
      "Forecast & model calibration analysis",
    ],
  },
  {
    group: "Engineering & Stack",
    items: [
      "Figma Variables, Miro & Mural",
      "React 19, TypeScript & Next.js",
      "Cloudflare Workers, Groq & Web Speech API",
      "Python (MNE, scikit-learn, TensorFlow)",
      "Playwright, Vitest & design-to-dev parity",
    ],
  },
]

export const SOCIAL_LINKS = [
  { label: "LinkedIn", href: "https://linkedin.com/in/thegarvmalik" },
  { label: "GitHub", href: "https://github.com/garvmalik" },
  { label: "Behance", href: "https://www.behance.net/garvmalik" },
]
