import { ImageResponse } from "next/og";
export const alt = "Damar Tyaga Wistara — Developer & Photographer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export default function Image() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", background: "#14151C", color: "#EEEFF5", padding: 80 }}>
        <div style={{ display: "flex", fontSize: 26, letterSpacing: 6, color: "#9EA2F2" }}>DAMAR TYAGA WISTARA</div>
        <div style={{ display: "flex", flexDirection: "column", fontSize: 84, fontWeight: 700, lineHeight: 1.05 }}>
          <div style={{ display: "flex" }}>Building digital experiences.</div>
          <div style={{ display: "flex", color: "#A0A3B2" }}>Capturing real moments.</div>
        </div>
        <div style={{ display: "flex", fontSize: 28, color: "#A0A3B2" }}>Developer &amp; Photographer · Malang, Indonesia</div>
      </div>
    ),
    size
  );
}
