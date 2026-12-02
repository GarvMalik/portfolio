import { OG_SIZE, renderPortfolioOg } from "@/components/OgCard"

export const size = OG_SIZE
export const contentType = "image/png"
export const alt = "PlayPal · Case Study by Garv Malik"

export default function OpenGraphImage() {
  return renderPortfolioOg({
    context: "Design System & Mobile Interaction · 2025",
    title: "PlayPal",
    subtitle:
      "Skill-matched pickup sports partners and integrated venue booking in one single-sheet flow.",
    accent: "#3B82F6",
    footerRight: "garvmalik.lol/projects/playpal",
  })
}
