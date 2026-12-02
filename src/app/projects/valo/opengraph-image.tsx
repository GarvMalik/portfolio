import { OG_SIZE, renderEditorialOg } from "@/components/OgCard"

export const size = OG_SIZE
export const contentType = "image/png"
export const alt = "Valo — Case Study by Garv Malik"

export default function OpenGraphImage() {
  return renderEditorialOg({
    eyebrow: "Case Study 01 · Product Design, Design System & PWA",
    title: "Valo",
    subtitle:
      "Light and weather planning for photographers — sun, moon, and sky on one honest timeline.",
    accent: "#22505D",
    footerRight: "garvmalik.lol/projects/valo",
  })
}
