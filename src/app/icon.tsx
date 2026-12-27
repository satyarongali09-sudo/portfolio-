import { ImageResponse } from "next/og";

export const size = { width: 32, height: 32 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          background: "linear-gradient(180deg, #3593ff 0%, #0054e3 65%, #003ca8 100%)",
          borderRadius: 6,
          border: "2px solid #ffffff",
          position: "relative",
        }}
      >
        <div
          style={{
            display: "flex",
            position: "absolute",
            top: 2,
            left: 2,
            right: 2,
            height: 4,
          }}
        >
          <div style={{ flex: 1, background: "#f25022" }} />
          <div style={{ flex: 1, background: "#7fba00" }} />
          <div style={{ flex: 1, background: "#00a4ef" }} />
          <div style={{ flex: 1, background: "#ffb900" }} />
        </div>
        <div
          style={{
            color: "#ffffff",
            fontSize: 19,
            fontWeight: 800,
            marginTop: 3,
            fontFamily: "sans-serif",
          }}
        >
          S
        </div>
      </div>
    ),
    { ...size }
  );
}
