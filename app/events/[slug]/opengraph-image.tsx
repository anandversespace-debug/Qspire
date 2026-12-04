import { ImageResponse } from "next/og";
import { getBlogPostBySlug } from "@/lib/cms/store";

export const runtime = "nodejs";
export const alt = "Qspire Techno Solutions Event";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default async function EventOpenGraphImage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const eventItem = await getBlogPostBySlug(slug);

  const title = eventItem?.title || "Qspire Events & Updates";
  const category = eventItem?.category || "Events";
  const author = eventItem?.author || "Qspire Team";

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
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <span
            style={{
              fontSize: "20px",
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              color: "#F0B98C",
              fontWeight: 600,
            }}
          >
            {category}
          </span>
          <span style={{ fontSize: "20px", color: "rgba(255,255,255,0.75)" }}>
            Qspire Techno Solutions
          </span>
        </div>

        <h1
          style={{
            fontSize: "54px",
            fontWeight: 700,
            lineHeight: 1.15,
            margin: 0,
            maxWidth: "980px",
            letterSpacing: "-0.03em",
          }}
        >
          {title}
        </h1>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            fontSize: "20px",
            color: "rgba(255,255,255,0.8)",
            borderTop: "1px solid rgba(255,255,255,0.18)",
            paddingTop: "24px",
          }}
        >
          <span>Hosted by {author}</span>
          <span style={{ color: "#DD8540" }}>qspiretechno.com/events</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
