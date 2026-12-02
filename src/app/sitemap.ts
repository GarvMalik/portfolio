import type { MetadataRoute } from "next"
import { PROJECTS } from "@/data/projects"

const BASE_URL = "https://garvmalik.lol"

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date()

  return [
    {
      url: BASE_URL,
      lastModified,
      changeFrequency: "monthly",
      priority: 1,
    },
    ...PROJECTS.map((project) => ({
      url: `${BASE_URL}${project.href}`,
      lastModified,
      changeFrequency: "yearly" as const,
      priority: ["valo", "kajo", "talos"].includes(project.slug) ? 0.9 : 0.8,
    })),
  ]
}
