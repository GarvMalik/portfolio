import { OG_SIZE, renderPortfolioOg } from "@/components/OgCard"

export const size = OG_SIZE
export const contentType = "image/png"
export const alt = "Talos Care · Case Study by Garv Malik"

export default function OpenGraphImage() {
  return renderPortfolioOg({
    context: "Conversational AI & Voice UX · 2025",
    title: "Talos Care",
    subtitle:
      "Pre-appointment voice and chat symptom screening with zero-backend QR clinical handoff.",
    accent: "#4ADE80",
    footerRight: "garvmalik.lol/projects/talos",
  })
}
