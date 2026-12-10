import { ImageResponse } from "next/og";
import { SITE_CONFIG } from "./lib/site";

export const runtime = "edge";

export const alt = SITE_CONFIG.title;
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

const STACK = [
  "Next.js",
  "React Native",
  "NestJS",
  "Django",
  "Redis",
  "Docker",
];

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
          backgroundColor: "#09090B",
          color: "#FAFAFA",
          padding: "64px 72px",
          borderTop: "8px solid #DC143C",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "18px" }}>
            <div
              style={{
                width: "56px",
                height: "56px",
                borderRadius: "14px",
                backgroundColor: "#DC143C",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "32px",
                fontWeight: 800,
                color: "#FAFAFA",
              }}
            >
              H
            </div>
            <span
              style={{
                fontSize: "26px",
                fontWeight: 700,
                color: "#FB7185",
              }}
            >
              {SITE_CONFIG.shortName}.
            </span>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "10px",
              padding: "10px 20px",
              borderRadius: "999px",
              backgroundColor: "#121216",
              border: "1px solid #27272A",
              fontSize: "18px",
              color: "#E4E4E7",
            }}
          >
            <div
              style={{
                width: "10px",
                height: "10px",
                borderRadius: "999px",
                backgroundColor: "#DC143C",
                display: "flex",
              }}
            />
            <span>Available for Remote Roles</span>
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <span
            style={{
              fontSize: "24px",
              color: "#FB7185",
              fontWeight: 600,
              letterSpacing: "0.06em",
            }}
          >
            {SITE_CONFIG.role.toUpperCase()}
          </span>
          <div
            style={{
              display: "flex",
              fontSize: "64px",
              fontWeight: 800,
              lineHeight: 1.08,
              letterSpacing: "-0.02em",
            }}
          >
            {SITE_CONFIG.name}
          </div>
          <div
            style={{
              display: "flex",
              fontSize: "24px",
              color: "#A1A1AA",
              lineHeight: 1.4,
              maxWidth: "920px",
            }}
          >
            Engineering scalable web platforms, distributed data-sync systems,
            and real-time mobile applications.
          </div>
        </div>

        <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
          {STACK.map((item) => (
            <div
              key={item}
              style={{
                display: "flex",
                padding: "10px 18px",
                borderRadius: "10px",
                backgroundColor: "#121216",
                border: "1px solid #27272A",
                fontSize: "18px",
                color: "#FAFAFA",
                fontWeight: 600,
              }}
            >
              {item}
            </div>
          ))}
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
