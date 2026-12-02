import { OG_SIZE, renderPortfolioOg } from "@/components/OgCard"

export const size = OG_SIZE
export const contentType = "image/png"
export const alt = "MyTown · Case Study by Garv Malik"

export default function OpenGraphImage() {
  return renderPortfolioOg({
    context: "Service Design & Co-Creation · 2025",
    title: "MyTown",
    subtitle:
      "Sequenced first-month relocation roadmap and Figma design system for international students in Finland.",
    accent: "#60A5FA",
    footerRight: "garvmalik.lol/projects/mytown",
  })
}
