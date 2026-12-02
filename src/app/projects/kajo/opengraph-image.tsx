import { OG_SIZE, renderEditorialOg } from "@/components/OgCard"

export const size = OG_SIZE
export const contentType = "image/png"
export const alt = "Kajo — Case Study by Garv Malik"

export default function OpenGraphImage() {
  return renderEditorialOg({
    eyebrow: "Case Study 02 · Night-Vision Design System & Forecast Engine",
    title: "Kajo",
    subtitle:
      "An honest Northern Lights and sky-visibility outlook for Finland, built for dark-adapted eyes.",
    accent: "#186446",
    footerRight: "garvmalik.lol/projects/kajo",
  })
}
