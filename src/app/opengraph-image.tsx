import { ImageResponse } from "next/og";
import { siteConfig } from "@/lib/site-config";

export const alt = siteConfig.name;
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
          padding: 80,
          background: "#171717",
          color: "#f5f0e8",
        }}
      >
        <div style={{ fontSize: 28, letterSpacing: "0.2em", color: "#ff3a24", textTransform: "uppercase" }}>
          Target agency
        </div>
        <div style={{ fontSize: 56, fontWeight: 700, marginTop: 24, lineHeight: 1.1, maxWidth: 900 }}>
          Agence marketing & communication — Mulhouse & Alsace
        </div>
      </div>
    ),
    { ...size },
  );
}