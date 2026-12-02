import { OG_SIZE, renderEditorialOg } from "@/components/OgCard"

export const size = OG_SIZE
export const contentType = "image/png"
export const alt = "CityLoop — Case Study by Garv Malik"

export default function OpenGraphImage() {
  return renderEditorialOg({
    eyebrow: "Case Study 02 · Context-Aware Mobile UX",
    title: "CityLoop",
    subtitle:
      "Weather- and mood-aware local discovery designed for spontaneous evenings in Tampere, Finland.",
    accent: "#A93F1B",
    footerRight: "garvmalik.lol/projects/cityloop",
  })
}
