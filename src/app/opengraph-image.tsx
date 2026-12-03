import { ImageResponse } from "next/og";

export const alt = "gsVista — Geospatial Innovation, Science & Analysis";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#ffffff",
          padding: "72px",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "18px" }}>
          <div
            style={{
              width: "56px",
              height: "56px",
              borderRadius: "14px",
              backgroundColor: "#2563eb",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "#ffffff",
              fontSize: "30px",
              fontWeight: 700,
            }}
          >
            g
          </div>
          <div
            style={{
              fontSize: "38px",
              fontWeight: 700,
              color: "#0b1220",
              letterSpacing: "-0.02em",
            }}
          >
            gsVista
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "22px" }}>
          <div
            style={{
              fontSize: "68px",
              lineHeight: 1.05,
              fontWeight: 800,
              color: "#0b1220",
              letterSpacing: "-0.03em",
              maxWidth: "1000px",
            }}
          >
            Geospatial innovation, science & analysis
          </div>
          <div
            style={{
              fontSize: "29px",
              lineHeight: 1.35,
              color: "#475569",
              maxWidth: "940px",
            }}
          >
            Satellite remote sensing · Flood risk modeling · Precision
            agriculture · GIS consultancy
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            fontSize: "24px",
            color: "#64748b",
          }}
        >
          <span>www.gsvista.com</span>
          <span style={{ color: "#2563eb", fontWeight: 600 }}>
            Lagos, Nigeria
          </span>
        </div>
      </div>
    ),
    { ...size },
  );
}
