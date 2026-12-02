import { OG_SIZE, renderEditorialOg } from "@/components/OgCard"

export const size = OG_SIZE
export const contentType = "image/png"
export const alt = "MyTown — Case Study by Garv Malik"

export default function OpenGraphImage() {
  return renderEditorialOg({
    eyebrow: "Case Study 03 · Service Design & Co-Creation",
    title: "MyTown",
    subtitle:
      "Sequenced first-month relocation roadmap and design system for international students in Finland.",
    accent: "#225382",
    footerRight: "garvmalik.lol/projects/mytown",
  })
}
