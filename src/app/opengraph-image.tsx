import { OG_SIZE, renderPortfolioOg } from "@/components/OgCard"

export const size = OG_SIZE
export const contentType = "image/png"
export const alt = "Garv Malik · UX & Product Designer"

export default function OpenGraphImage() {
  return renderPortfolioOg({
    context: "Portfolio · 2026",
    title: "Calm, honest software for messy real-world decisions.",
    subtitle:
      "M.Sc. Human-Technology Interaction at Tampere University, grounded in Computer Science.",
    accent: "#60A5FA",
  })
}
