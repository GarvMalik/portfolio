import { OG_SIZE, renderPortfolioOg } from "@/components/OgCard"

export const size = OG_SIZE
export const contentType = "image/png"
export const alt = "EEG ADHD Classification · B.Tech Thesis by Garv Malik"

export default function OpenGraphImage() {
  return renderPortfolioOg({
    context: "Machine Learning & Signal Processing Thesis · 2024",
    title: "EEG ADHD Classification",
    subtitle:
      "Detecting childhood ADHD on 19-channel EEG signals from 121 children with 98.53% CNN accuracy.",
    accent: "#A78BFA",
    footerRight: "garvmalik.lol/projects/eeg-adhd",
  })
}
