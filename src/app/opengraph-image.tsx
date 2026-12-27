import { ImageResponse } from "next/og";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 64,
          backgroundColor: "#2455C5",
          color: "#F7F3E9",
          border: "16px solid #171717",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div
            style={{
              backgroundColor: "#174D3C",
              padding: "8px 18px",
              fontSize: 22,
              fontWeight: 700,
              letterSpacing: 3,
              border: "3px solid #171717",
            }}
          >
            PERSONAL WORKSPACE
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          <div style={{ fontSize: 108, fontWeight: 800, letterSpacing: -4, lineHeight: 1 }}>
            SATYA.OS
          </div>
          <div style={{ fontSize: 40, color: "#EFE6D6", fontWeight: 500 }}>
            I turn ideas into digital products.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "3px solid rgba(247,243,233,0.35)",
            paddingTop: 24,
            fontSize: 24,
            color: "#EFE6D6",
          }}
        >
          <span>AI Engineer · Product Engineer · Creative Developer</span>
          <span style={{ color: "#E85B50", fontWeight: 700 }}>B.Tech CSE 2029</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
