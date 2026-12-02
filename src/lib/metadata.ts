import type { Metadata } from "next"
import { getProjectBySlug, type ProjectEntry } from "@/data/projects"

const BASE_URL = "https://garvmalik.lol"

export function buildCaseStudyMetadata(
  slug: ProjectEntry["slug"],
  {
    title,
    description,
    ogDescription,
  }: {
    title: string
    description: string
    ogDescription: string
  }
): Metadata {
  const project = getProjectBySlug(slug)
  const url = `${BASE_URL}${project.href}`
  const shareTitle = `${project.title} · Garv Malik`

  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title: shareTitle,
      description: ogDescription,
      url,
      siteName: "Garv Malik",
      locale: "en_US",
      type: "article",
    },
    twitter: {
      card: "summary_large_image",
      creator: "@thegarvmalik",
      title: shareTitle,
      description: ogDescription,
    },
  }
}
