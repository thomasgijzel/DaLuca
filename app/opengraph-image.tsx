import { ImageResponse } from "next/og";

export const alt = "Rick Daluca — Allround DJ";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OgImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 80, background: "radial-gradient(ellipse at 75% 0%, #3a3020 0%, #0a0a09 60%)", color: "#f5f2ea" }}>
        <div style={{ fontSize: 30, letterSpacing: 10, color: "#ccb06a" }}>RICK DALUCA</div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 84, lineHeight: 1, letterSpacing: -3 }}>De dansvloer vol.</div>
          <div style={{ fontSize: 84, lineHeight: 1, letterSpacing: -3, color: "#ccb06a" }}>Van eerste dans tot laatste plaat.</div>
        </div>
        <div style={{ fontSize: 26, color: "#b4afa6" }}>Allround DJ & producer · Bruiloft · Bedrijfsfeest · Events</div>
      </div>
    ),
    size,
  );
}
