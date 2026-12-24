import { ImageResponse } from "next/og";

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
          background: "#0A0A0B",
          color: "#F5F5F7",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 72px",
          border: "1px solid rgba(255, 255, 255, 0.12)",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "12px",
              fontSize: "22px",
              fontWeight: 700,
              letterSpacing: "0.06em",
            }}
          >
            <span style={{ color: "#B5F23D" }}>AK</span>
            <span style={{ color: "#858B96" }}>PORTFOLIO</span>
          </div>
          <div
            style={{
              display: "flex",
              padding: "8px 18px",
              borderRadius: "999px",
              border: "1px solid rgba(181, 242, 61, 0.35)",
              color: "#B5F23D",
              fontSize: "18px",
              fontWeight: 600,
            }}
          >
            8.1 CGPA · SVCE CHENNAI
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div style={{ fontSize: "72px", fontWeight: 700, lineHeight: 1.05, letterSpacing: "-0.03em" }}>
            Aneesh Kashyap K S
          </div>
          <div style={{ fontSize: "30px", color: "#B5F23D", fontWeight: 500 }}>
            Software Engineering Candidate &amp; Data Analyst
          </div>
          <div style={{ fontSize: "22px", color: "#B8BCC4" }}>
            Python · SQL · Pandas · NumPy · Power BI · Scikit-learn · Next.js
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            borderTop: "1px solid rgba(255, 255, 255, 0.1)",
            paddingTop: "24px",
            fontSize: "20px",
            color: "#858B96",
          }}
        >
          <span>103,024 Bookings · 52,560 AQI Readings · 30,000 Orders</span>
          <span style={{ color: "#F5F5F7" }}>portfolio-ksaneeshkashyap.vercel.app</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
