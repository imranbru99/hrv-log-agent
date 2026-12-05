import { ImageResponse } from "next/og";

export const size = { width: 32, height: 32 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: 32,
          height: 32,
          background: "#1c201e",
          display: "flex",
          alignItems: "flex-end",
          justifyContent: "center",
          gap: 3,
          padding: "6px 6px 7px",
        }}
      >
        <div style={{ width: 3, height: 10, background: "#7eecc0" }} />
        <div style={{ width: 3, height: 18, background: "#7eecc0" }} />
        <div style={{ width: 3, height: 12, background: "#7eecc0" }} />
        <div style={{ width: 3, height: 16, background: "#7eecc0" }} />
      </div>
    ),
    { ...size },
  );
}
