import { OG_SIZE, renderEditorialOg } from "@/components/OgCard"

export const size = OG_SIZE
export const contentType = "image/png"
export const alt = "Noise & Reaction Time — Research Study by Garv Malik"

export default function OpenGraphImage() {
  return renderEditorialOg({
    eyebrow: "Case Study 05 · Experimental HCI Research",
    title: "Noise & Reaction Time",
    subtitle:
      "Controlled lab study comparing objective motor speed (p = .687) against perceived focus loss (p = .020).",
    accent: "#8A5C0E",
    footerRight: "garvmalik.lol/projects/noise-experiment",
  })
}
