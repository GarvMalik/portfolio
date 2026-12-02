import { ImageResponse } from "next/og"

export const OG_SIZE = {
  width: 1200,
  height: 630,
}

export function renderEditorialOg({
  eyebrow,
  title,
  subtitle,
  accent = "#B43C1B",
  footerRight = "garvmalik.lol",
}: {
  eyebrow: string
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
          backgroundColor: "#F6F4EF",
          color: "#161614",
          fontFamily: "sans-serif",
        }}
      >
        {/* Top bar */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderBottom: "1px solid rgba(22, 22, 20, 0.14)",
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
                fontSize: "20px",
                fontWeight: 600,
                letterSpacing: "-0.01em",
              }}
            >
              Garv Malik
            </span>
          </div>
          <span
            style={{
              fontSize: "16px",
              color: "#625E56",
              letterSpacing: "0.08em",
              textTransform: "uppercase",
            }}
          >
            {eyebrow}
          </span>
        </div>

        {/* Center headline */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "20px",
            maxWidth: "980px",
          }}
        >
          <div
            style={{
              fontSize: "66px",
              fontWeight: 600,
              lineHeight: 1.05,
              letterSpacing: "-0.035em",
              color: "#161614",
            }}
          >
            {title}
          </div>
          <div
            style={{
              fontSize: "28px",
              lineHeight: 1.4,
              color: "#43413B",
              maxWidth: "880px",
            }}
          >
            {subtitle}
          </div>
        </div>

        {/* Footer */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid rgba(22, 22, 20, 0.14)",
            paddingTop: "24px",
            fontSize: "18px",
            color: "#625E56",
          }}
        >
          <span>UX/UI &amp; Product Designer · Tampere, Finland</span>
          <span style={{ color: accent, fontWeight: 600 }}>{footerRight}</span>
        </div>
      </div>
    ),
    OG_SIZE
  )
}
