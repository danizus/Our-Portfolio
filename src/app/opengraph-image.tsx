import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "Daniyal & Hassan — Two Engineers. Zero Agency Bloat.";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#050505",
          padding: "64px 72px",
          color: "#FFFFFF",
          fontFamily: "sans-serif",
          border: "1px solid rgba(255,255,255,0.08)",
        }}
      >
        {/* Top bar */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <div
              style={{
                width: 44,
                height: 44,
                borderRadius: 999,
                border: "1px solid rgba(255,255,255,0.3)",
                backgroundColor: "rgba(255,255,255,0.06)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: 5,
              }}
            >
              <div
                style={{
                  width: 8,
                  height: 20,
                  borderRadius: 2,
                  backgroundColor: "#FFFFFF",
                }}
              />
              <div
                style={{
                  width: 8,
                  height: 20,
                  borderRadius: 2,
                  border: "1.5px solid #A1A1AA",
                }}
              />
            </div>
            <div style={{ fontSize: 24, fontWeight: 700, letterSpacing: -0.5 }}>
              Daniyal &amp; Hassan
            </div>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 10,
              padding: "8px 16px",
              borderRadius: 999,
              border: "1px solid rgba(255,255,255,0.16)",
              backgroundColor: "#0E0E11",
              fontSize: 14,
              color: "#D4D4D8",
              letterSpacing: 1.5,
              textTransform: "uppercase",
            }}
          >
            <div
              style={{
                width: 8,
                height: 8,
                borderRadius: 999,
                backgroundColor: "#22C55E",
              }}
            />
            Open for Freelance Projects
          </div>
        </div>

        {/* Main display headline */}
        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <div
            style={{
              fontSize: 72,
              fontWeight: 900,
              lineHeight: 1.0,
              letterSpacing: -3,
              color: "#FFFFFF",
            }}
          >
            Two Engineers.
          </div>
          <div
            style={{
              fontSize: 72,
              fontWeight: 500,
              lineHeight: 1.0,
              letterSpacing: -3,
              color: "#A1A1AA",
            }}
          >
            Zero Agency Bloat.
          </div>
          <div
            style={{
              marginTop: 12,
              fontSize: 24,
              color: "#71717A",
              maxWidth: 880,
              lineHeight: 1.45,
            }}
          >
            Custom AI chatbots, automated document parsing, multi-agent workflows,
            and production full-stack platforms—built directly with you.
          </div>
        </div>

        {/* Bottom capabilities strip */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid rgba(255,255,255,0.1)",
            paddingTop: 24,
            fontSize: 15,
            color: "#A1A1AA",
            letterSpacing: 1.6,
            textTransform: "uppercase",
          }}
        >
          <span>Hassan · AI Engineer</span>
          <span>End-to-End System Design</span>
          <span>Daniyal · Platform Engineer</span>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
