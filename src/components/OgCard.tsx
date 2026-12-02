import { ImageResponse } from "next/og"

export const OG_SIZE = {
  width: 1200,
  height: 630,
}

export function renderPortfolioOg({
  context,
  title,
  subtitle,
  accent = "#60A5FA",
  footerRight = "garvmalik.lol",
}: {
  context: string
  title: string
  subtitle: string
  accent?: string
  footerRight?: string
}) {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "68px 76px",
          backgroundColor: "#0B0C0F",
          color: "#F3F4F6",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderBottom: "1px solid rgba(243, 244, 246, 0.14)",
            paddingBottom: "24px",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
            <div
              style={{
                width: "10px",
                height: "10px",
                borderRadius: "999px",
                backgroundColor: accent,
              }}
            />
            <span
              style={{
                fontSize: "21px",
                fontWeight: 600,
                letterSpacing: "-0.015em",
                color: "#F3F4F6",
              }}
            >
              Garv Malik
            </span>
          </div>
          <span
            style={{
              fontSize: "18px",
              color: "#9CA3AF",
            }}
          >
            {context}
          </span>
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "22px",
            maxWidth: "980px",
          }}
        >
          <div
            style={{
              fontSize: "68px",
              fontWeight: 600,
              lineHeight: 1.04,
              letterSpacing: "-0.035em",
              color: "#F3F4F6",
            }}
          >
            {title}
          </div>
          <div
            style={{
              fontSize: "28px",
              lineHeight: 1.42,
              color: "#B4BCC8",
              maxWidth: "880px",
            }}
          >
            {subtitle}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid rgba(243, 244, 246, 0.14)",
            paddingTop: "24px",
            fontSize: "18px",
            color: "#9CA3AF",
          }}
        >
          <span>UX &amp; Product Designer · Tampere 61.5° N</span>
          <span style={{ color: accent, fontWeight: 600 }}>{footerRight}</span>
        </div>
      </div>
    ),
    OG_SIZE
  )
}
