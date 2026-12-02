import { OG_SIZE, renderEditorialOg } from "@/components/OgCard"

export const size = OG_SIZE
export const contentType = "image/png"
export const alt = "Garv Malik — UX/UI & Product Designer"

export default function OpenGraphImage() {
  return renderEditorialOg({
    eyebrow: "Portfolio · 2026",
    title: "Designing clear, unhurried interfaces for messy real-world decisions.",
    subtitle:
      "M.Sc. Human-Technology Interaction at Tampere University · Computer Science background.",
    accent: "#B43C1B",
  })
}
