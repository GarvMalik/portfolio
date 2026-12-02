import { OG_SIZE, renderEditorialOg } from "@/components/OgCard"

export const size = OG_SIZE
export const contentType = "image/png"
export const alt = "Talos Care — Case Study by Garv Malik"

export default function OpenGraphImage() {
  return renderEditorialOg({
    eyebrow: "Case Study 01 · Conversational AI & Voice UX",
    title: "Talos Care",
    subtitle:
      "Pre-appointment voice and chat symptom screening with zero-backend QR clinical handoff.",
    accent: "#25542E",
    footerRight: "garvmalik.lol/projects/talos",
  })
}
