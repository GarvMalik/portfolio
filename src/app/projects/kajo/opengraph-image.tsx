import { OG_SIZE, renderPortfolioOg } from "@/components/OgCard"

export const size = OG_SIZE
export const contentType = "image/png"
export const alt = "Kajo · Case Study by Garv Malik"

export default function OpenGraphImage() {
  return renderPortfolioOg({
    context: "Night-Vision Design System & Forecast Engine · 2026",
    title: "Kajo",
    subtitle:
      "Northern Lights and sky-visibility outlook for Finland, built for dark-adapted eyes.",
    accent: "#34D399",
    footerRight: "garvmalik.lol/projects/kajo",
  })
}
