import { ImageResponse } from "next/og";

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
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "72px 84px",
          background:
            "radial-gradient(circle at 80% 25%, rgba(66, 149, 234, 0.28), transparent 48%), #05070d",
          color: "#f8fafc",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            fontSize: 22,
            letterSpacing: "0.24em",
            color: "#38bdf8",
            textTransform: "uppercase",
            marginBottom: 18,
          }}
        >
          Portfolio
        </div>
        <div
          style={{
            display: "flex",
            alignItems: "baseline",
            fontSize: 78,
            fontWeight: 800,
            lineHeight: 1.02,
            letterSpacing: "-0.02em",
            color: "#ffffff",
          }}
        >
          <span>YOUR</span>
          <span style={{ color: "#4ac8ff", marginLeft: 18 }}>NAME</span>
        </div>
        <div
          style={{
            fontSize: 32,
            fontStyle: "italic",
            color: "#cbd5e1",
            marginTop: 26,
          }}
        >
          &ldquo;Your personal tagline goes here.&rdquo;
        </div>
        <div
          style={{
            fontSize: 22,
            color: "#7dd3fc",
            marginTop: 28,
          }}
        >
          Your Degree · Aspiring Software Engineer · Builder
        </div>
      </div>
    ),
    { ...size }
  );
}
