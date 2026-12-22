import { ImageResponse } from "next/og";

export const alt = "Pratik Jadhav — Frontend Engineer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OG() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: 80,
          background: "linear-gradient(135deg,#0d0e10 55%,#3a1607)",
          color: "#f4f4f5",
        }}
      >
        <div style={{ fontSize: 26, color: "#ff8a4c", letterSpacing: 4, textTransform: "uppercase" }}>
          Frontend Engineer
        </div>
        <div style={{ fontSize: 92, fontWeight: 800, marginTop: 24, color: "#ff5a1f" }}>Pratik Jadhav</div>
        <div style={{ fontSize: 56, fontWeight: 600, marginTop: 6 }}>Software Engineer II</div>
        <div style={{ fontSize: 30, marginTop: 34, color: "#b4b6bd" }}>
          React.js · Next.js · TypeScript · JavaScript
        </div>
        <div style={{ fontSize: 26, marginTop: 18, color: "#7d808a" }}>Pune, India</div>
      </div>
    ),
    size
  );
}
