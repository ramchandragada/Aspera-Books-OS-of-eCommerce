import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "GSTCO Books — books, GST filing, CA support";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          background: "linear-gradient(135deg, #064E3B 0%, #047857 60%, #10B981 100%)",
          color: "white",
          padding: "72px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          fontFamily: "Inter, system-ui, sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16, fontSize: 28, opacity: 0.9 }}>
          <div
            style={{
              width: 48,
              height: 48,
              borderRadius: 12,
              background: "rgba(255,255,255,0.14)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            📘
          </div>
          <span style={{ fontWeight: 600 }}>GSTCO Books</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div style={{ fontSize: 72, lineHeight: 1.05, fontWeight: 600, letterSpacing: "-0.02em" }}>
            Keep your GST active.
            <br />
            We handle the rest.
          </div>
          <div style={{ fontSize: 28, opacity: 0.85, maxWidth: 900 }}>
            Books, GST filing, and local CA support for India's e-commerce sellers.
          </div>
        </div>
      </div>
    ),
    { ...size },
  );
}
