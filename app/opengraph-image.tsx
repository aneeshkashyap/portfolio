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
          background: "#0A0E14",
          color: "#F3F6FB",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "56px 64px",
          border: "2px solid #1C2433",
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
              color: "#22D3EE",
              fontSize: "24px",
              fontWeight: 700,
            }}
          >
            <span>AK_</span>
            <span style={{ color: "#7B8AA1" }}>{"// ANALYST WORKSTATION"}</span>
          </div>
          <div
            style={{
              display: "flex",
              padding: "8px 18px",
              borderRadius: "999px",
              border: "1px solid #34D399",
              color: "#34D399",
              fontSize: "20px",
              fontWeight: 600,
            }}
          >
            8.1 CGPA · SVCE CHENNAI
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div style={{ fontSize: "66px", fontWeight: 800, lineHeight: 1.08 }}>
            Aneesh Kashyap K S
          </div>
          <div style={{ fontSize: "32px", color: "#22D3EE", fontWeight: 600 }}>
            Software Engineering Candidate &amp; Data Analyst
          </div>
          <div style={{ fontSize: "24px", color: "#B4C0D3" }}>
            Python • SQL • Pandas • NumPy • Power BI • Scikit-learn • Next.js
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            borderTop: "1px solid #1C2433",
            paddingTop: "24px",
            fontSize: "22px",
            color: "#7B8AA1",
          }}
        >
          <span>103,024+ Bookings • 52,560 AQI Readings • 30,000 Orders</span>
          <span style={{ color: "#34D399" }}>portfolio-ksaneeshkashyap.vercel.app</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
