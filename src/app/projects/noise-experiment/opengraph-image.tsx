import { OG_SIZE, renderPortfolioOg } from "@/components/OgCard"

export const size = OG_SIZE
export const contentType = "image/png"
export const alt = "Noise & Reaction Time · Research Study by Garv Malik"

export default function OpenGraphImage() {
  return renderPortfolioOg({
    context: "Experimental HCI Research · Tampere University",
    title: "Noise & Reaction Time",
    subtitle:
      "Controlled lab study comparing objective motor speed (p = .687) against perceived focus loss (p = .020).",
    accent: "#F59E0B",
    footerRight: "garvmalik.lol/projects/noise-experiment",
  })
}
