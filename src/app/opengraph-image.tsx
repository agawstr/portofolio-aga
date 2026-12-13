import { ImageResponse } from "next/og";
export const alt = "Damar Tyaga Wistara — Developer & Photographer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#111218",
          backgroundImage:
            "radial-gradient(circle at 82% 18%, rgba(99, 102, 241, 0.28) 0%, transparent 52%), radial-gradient(circle at 14% 88%, rgba(56, 189, 248, 0.14) 0%, transparent 48%)",
          color: "#EEEFF5",
          padding: "68px 80px",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 14,
            alignSelf: "flex-start",
            border: "1px solid rgba(158, 162, 242, 0.28)",
            backgroundColor: "rgba(255, 255, 255, 0.04)",
            borderRadius: 999,
            padding: "10px 22px",
          }}
        >
          <div style={{ width: 10, height: 10, borderRadius: 999, backgroundColor: "#9EA2F2" }} />
          <div style={{ display: "flex", fontSize: 20, letterSpacing: 5, color: "#C7CAFA" }}>DAMAR TYAGA WISTARA</div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", fontSize: 78, fontWeight: 700, lineHeight: 1.08, letterSpacing: -2 }}>
          <div style={{ display: "flex" }}>Building digital experiences.</div>
          <div style={{ display: "flex", gap: 18, color: "#989CAD" }}>
            <span>Capturing</span>
            <span style={{ color: "#A5B4FC", borderBottom: "4px solid #818CF8", paddingBottom: 4 }}>real moments.</span>
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid rgba(255, 255, 255, 0.12)",
            paddingTop: 26,
            fontSize: 24,
            color: "#A0A3B2",
          }}
        >
          <div style={{ display: "flex" }}>Developer &amp; Photographer · Malang, Indonesia</div>
          <div style={{ display: "flex", color: "#9EA2F2" }}>damar-tyaga.vercel.app</div>
        </div>
      </div>
    ),
    size
  );
}
