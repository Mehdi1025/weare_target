import { ImageResponse } from "next/og";

export const ogImageSize = { width: 1200, height: 630 };
export const ogImageContentType = "image/png";

export function renderOgImage(title: string) {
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
        <div
          style={{
            fontSize: 28,
            letterSpacing: "0.2em",
            color: "#ff3a24",
            textTransform: "lowercase",
          }}
        >
          Target agency
        </div>
        <div
          style={{
            fontSize: title.length > 42 ? 48 : 56,
            fontWeight: 700,
            marginTop: 24,
            lineHeight: 1.12,
            maxWidth: 1000,
          }}
        >
          {title}
        </div>
      </div>
    ),
    { ...ogImageSize },
  );
}