import { OG_SIZE, renderEditorialOg } from "@/components/OgCard"

export const size = OG_SIZE
export const contentType = "image/png"
export const alt = "PlayPal — Case Study by Garv Malik"

export default function OpenGraphImage() {
  return renderEditorialOg({
    eyebrow: "Case Study 04 · Design System & Mobile Product",
    title: "PlayPal",
    subtitle:
      "Skill-matched pickup sports partners and integrated venue booking in a single workflow.",
    accent: "#1B4FB9",
    footerRight: "garvmalik.lol/projects/playpal",
  })
}
