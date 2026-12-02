import { OG_SIZE, renderPortfolioOg } from "@/components/OgCard"

export const size = OG_SIZE
export const contentType = "image/png"
export const alt = "CityLoop · Case Study by Garv Malik"

export default function OpenGraphImage() {
  return renderPortfolioOg({
    context: "Context-Aware Mobile UX · 2025",
    title: "CityLoop",
    subtitle:
      "Weather- and mood-aware local discovery designed for spontaneous evenings in Tampere, Finland.",
    accent: "#D95F30",
    footerRight: "garvmalik.lol/projects/cityloop",
  })
}
