import { ImageResponse } from "next/og";

export const size = {
  width: 32,
  height: 32,
};

export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#070707",
          borderRadius: 8,
          border: "1.5px solid #d4547e",
          color: "#f0f0f0",
          fontSize: 15,
          fontWeight: 900,
          letterSpacing: "-0.04em",
          fontFamily: "system-ui, sans-serif",
        }}
      >
        <span>HK</span>
        <span style={{ color: "#d4547e" }}>.</span>
      </div>
    ),
    { ...size },
  );
}
