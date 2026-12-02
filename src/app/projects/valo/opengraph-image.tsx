import { OG_SIZE, renderPortfolioOg } from "@/components/OgCard"

export const size = OG_SIZE
export const contentType = "image/png"
export const alt = "Valo · Case Study by Garv Malik"

export default function OpenGraphImage() {
  return renderPortfolioOg({
    context: "Product Design, Design System & PWA · 2026",
    title: "Valo",
    subtitle:
      "Sun, moon, twilight phases, and cloud layers on one honest timeline for photographers.",
    accent: "#E5B052",
    footerRight: "garvmalik.lol/projects/valo",
  })
}
