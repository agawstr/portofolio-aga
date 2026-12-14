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
          backgroundColor: "#0E0C0B",
          backgroundImage:
            "radial-gradient(circle at 82% 18%, rgba(229, 55, 46, 0.24) 0%, transparent 52%), radial-gradient(circle at 14% 88%, rgba(229, 55, 46, 0.10) 0%, transparent 48%)",
          color: "#EDE8DF",
          padding: "68px 80px",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 14,
            alignSelf: "flex-start",
            border: "1px solid rgba(229, 55, 46, 0.4)",
            backgroundColor: "rgba(255, 255, 255, 0.03)",
            borderRadius: 999,
            padding: "10px 22px",
          }}
        >
          <div style={{ width: 10, height: 10, borderRadius: 999, backgroundColor: "#E5372E" }} />
          <div style={{ display: "flex", fontSize: 20, letterSpacing: 5, color: "#EDE8DF" }}>DAMAR TYAGA WISTARA</div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", fontSize: 68, fontWeight: 700, lineHeight: 1.1, letterSpacing: -2 }}>
          <div style={{ display: "flex" }}>I build web apps,</div>
          <div style={{ display: "flex", gap: 16, color: "#A39C92" }}>
            <span>and shoot</span>
            <span style={{ color: "#E5372E", borderBottom: "4px solid #E5372E", paddingBottom: 4 }}>stages, cars &amp; sunsets.</span>
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid rgba(237, 232, 223, 0.14)",
            paddingTop: 26,
            fontSize: 24,
            color: "#A39C92",
          }}
        >
          <div style={{ display: "flex" }}>Developer &amp; Photographer · Malang, Indonesia</div>
          <div style={{ display: "flex", color: "#E5372E" }}>damar-tyaga.vercel.app</div>
        </div>
      </div>
    ),
    size
  );
}
