import { ImageResponse } from "next/og";

export const runtime = "nodejs";
export const alt = "Qspire Techno Solutions Pvt. Ltd. — Empowering Skills. Enriching Careers.";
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
          background: "linear-gradient(135deg, #19006C 0%, #100047 100%)",
          color: "#FFFFFF",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
          <div
            style={{
              width: "14px",
              height: "14px",
              borderRadius: "9999px",
              background: "#DD8540",
            }}
          />
          <span
            style={{
              fontSize: "22px",
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              color: "#F0B98C",
              fontWeight: 600,
            }}
          >
            Qspire Techno Solutions Pvt. Ltd.
          </span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "20px", maxWidth: "960px" }}>
          <h1
            style={{
              fontSize: "58px",
              fontWeight: 700,
              lineHeight: 1.1,
              margin: 0,
              letterSpacing: "-0.03em",
            }}
          >
            Build better technology. Learn practical skills. Find new opportunities.
          </h1>
          <p
            style={{
              fontSize: "24px",
              lineHeight: 1.45,
              color: "rgba(255,255,255,0.82)",
              margin: 0,
            }}
          >
            Empowering Skills. Enriching Careers.
          </p>
        </div>

        <div
          style={{
            display: "flex",
            gap: "24px",
            fontSize: "18px",
            color: "#F0B98C",
            borderTop: "1px solid rgba(255,255,255,0.18)",
            paddingTop: "24px",
          }}
        >
          <span>Product Development</span>
          <span>·</span>
          <span>Trainings</span>
          <span>·</span>
          <span>Placements</span>
          <span>·</span>
          <span>HR Services</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
