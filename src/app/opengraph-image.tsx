import { ImageResponse } from "next/og";

export const alt = "Pham Hung Khoi | Front-End & Aspiring Full-Stack Developer";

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
          justifyContent: "space-between",
          padding: "64px 72px",
          backgroundColor: "#050505",
          backgroundImage:
            "radial-gradient(circle at 85% 15%, rgba(212, 84, 126, 0.28), transparent 45%), radial-gradient(circle at 15% 85%, rgba(212, 84, 126, 0.16), transparent 45%)",
          color: "#f0f0f0",
          fontFamily: "system-ui, sans-serif",
        }}
      >
        {/* Top Row: Brand Badge & Status */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", width: "100%" }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              padding: "10px 20px",
              borderRadius: 16,
              border: "2px solid rgba(212, 84, 126, 0.55)",
              backgroundColor: "#0c0c0e",
              fontSize: 28,
              fontWeight: 900,
            }}
          >
            <span>HK</span>
            <span style={{ color: "#d4547e" }}>.</span>
          </div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 10,
              padding: "10px 20px",
              borderRadius: 999,
              border: "1px solid rgba(16, 185, 129, 0.4)",
              backgroundColor: "rgba(16, 185, 129, 0.1)",
              color: "#34d399",
              fontSize: 18,
              fontWeight: 700,
              letterSpacing: "0.08em",
            }}
          >
            OPEN TO INTERNSHIPS
          </div>
        </div>

        {/* Middle: Name & Headline */}
        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <div
            style={{
              fontSize: 78,
              fontWeight: 900,
              lineHeight: 1.05,
              letterSpacing: "-0.03em",
              color: "#f5b8cc",
            }}
          >
            Pham Hung Khoi
          </div>
          <div
            style={{
              fontSize: 30,
              fontWeight: 500,
              color: "#a1a1aa",
              lineHeight: 1.35,
            }}
          >
            2nd Information Technology @ HCMUS · Front-End &amp; Aspiring Full-Stack Developer
          </div>
        </div>

        {/* Bottom: Highlight Pills */}
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          {["1st Prize DevCamp '26", "GPA 8.35 / 10", "React · Next.js · TypeScript"].map((label) => (
            <div
              key={label}
              style={{
                display: "flex",
                padding: "10px 22px",
                borderRadius: 999,
                border: "1px solid #242424",
                backgroundColor: "#0c0c0e",
                color: "#e4e4e7",
                fontSize: 20,
                fontWeight: 600,
              }}
            >
              {label}
            </div>
          ))}
        </div>
      </div>
    ),
    { ...size },
  );
}
