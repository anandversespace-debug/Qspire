import { ImageResponse } from "next/og";

export const runtime = "edge";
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
          background: "#19006C",
          borderRadius: "36px",
          color: "#FFFFFF",
          fontSize: "108px",
          fontWeight: 700,
          fontFamily: "sans-serif",
          borderBottom: "14px solid #DD8540",
        }}
      >
        Q
      </div>
    ),
    { ...size }
  );
}
