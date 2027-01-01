import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "Brian Hufnus — Software Engineer II";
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
          justifyContent: "center",
          padding: "80px",
          background: "#0b1220",
          color: "#f8fafc"
        }}
      >
        <div
          style={{
            fontSize: 28,
            letterSpacing: 2,
            textTransform: "uppercase",
            color: "#93c5fd",
            marginBottom: 24
          }}
        >
          Portfolio
        </div>
        <div style={{ fontSize: 72, fontWeight: 700, lineHeight: 1.1 }}>
          Brian Hufnus
        </div>
        <div style={{ fontSize: 36, marginTop: 20, color: "#e2e8f0" }}>
          Software Engineer II
        </div>
        <div style={{ fontSize: 28, marginTop: 16, color: "#94a3b8" }}>
          Northwestern Mutual · Milwaukee
        </div>
      </div>
    ),
    { ...size }
  );
}
