import { ImageResponse } from "next/og";

export const size = {
  width: 180,
  height: 180,
};

export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "linear-gradient(135deg, #12080d 0%, #050505 100%)",
          borderRadius: 40,
          border: "4px solid #d4547e",
          color: "#f0f0f0",
          fontSize: 82,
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
