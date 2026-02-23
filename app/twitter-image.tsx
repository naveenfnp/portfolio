import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const alt = "Sandeep Kumar — Engineering the AI Layer of Enterprise HR";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OGImage() {
  const photoBuffer = await readFile(join(process.cwd(), "public", "sandeep.jpeg"));
  const photoBase64 = `data:image/jpeg;base64,${photoBuffer.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          background: "#050505",
          position: "relative",
        }}
      >
        {/* Gradient background accent */}
        <div
          style={{
            position: "absolute",
            top: -100,
            right: -100,
            width: 500,
            height: 500,
            borderRadius: "50%",
            background:
              "radial-gradient(circle, rgba(59,130,246,0.15) 0%, transparent 70%)",
            display: "flex",
          }}
        />
        <div
          style={{
            position: "absolute",
            bottom: -80,
            left: -80,
            width: 400,
            height: 400,
            borderRadius: "50%",
            background:
              "radial-gradient(circle, rgba(139,92,246,0.12) 0%, transparent 70%)",
            display: "flex",
          }}
        />

        {/* Content */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "flex-start",
            width: "100%",
            height: "100%",
            padding: "60px 80px",
            gap: 60,
          }}
        >
          {/* Photo */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              flexShrink: 0,
            }}
          >
            <div
              style={{
                width: 220,
                height: 220,
                borderRadius: "50%",
                overflow: "hidden",
                border: "3px solid rgba(59,130,246,0.5)",
                boxShadow: "0 0 40px rgba(59,130,246,0.2)",
                display: "flex",
              }}
            >
              <img
                src={photoBase64}
                width={220}
                height={220}
                style={{ objectFit: "cover" }}
              />
            </div>
          </div>

          {/* Text */}
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              flex: 1,
            }}
          >
            {/* Badge */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 8,
                marginBottom: 20,
              }}
            >
              <div
                style={{
                  width: 8,
                  height: 8,
                  borderRadius: "50%",
                  background: "#22c55e",
                  display: "flex",
                }}
              />
              <span
                style={{
                  fontSize: 16,
                  color: "#a1a1aa",
                  letterSpacing: "0.05em",
                }}
              >
                Building AI agents for enterprise HR
              </span>
            </div>

            {/* Name */}
            <div
              style={{
                fontSize: 52,
                fontWeight: 700,
                color: "#f5f5f5",
                lineHeight: 1.1,
                display: "flex",
              }}
            >
              Sandeep Kumar
            </div>

            {/* Title */}
            <div
              style={{
                fontSize: 28,
                fontWeight: 600,
                lineHeight: 1.3,
                marginTop: 12,
                display: "flex",
                background:
                  "linear-gradient(135deg, #3b82f6, #8b5cf6, #06b6d4)",
                backgroundClip: "text",
                color: "transparent",
              }}
            >
              AI-Native HR Tech Architect
            </div>

            {/* Description */}
            <div
              style={{
                fontSize: 17,
                color: "#71717a",
                lineHeight: 1.5,
                marginTop: 16,
                maxWidth: 520,
                display: "flex",
              }}
            >
              16+ years engineering multi-platform HRMS ecosystems, AI agents &
              enterprise transformation at scale.
            </div>

            {/* Metrics */}
            <div
              style={{
                display: "flex",
                gap: 32,
                marginTop: 28,
              }}
            >
              {[
                { value: "7–10", label: "Platforms" },
                { value: "10K+", label: "Employees" },
                { value: "95%", label: "Adoption" },
              ].map((m) => (
                <div
                  key={m.label}
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                  }}
                >
                  <span
                    style={{
                      fontSize: 22,
                      fontWeight: 700,
                      color: "#3b82f6",
                      display: "flex",
                    }}
                  >
                    {m.value}
                  </span>
                  <span
                    style={{
                      fontSize: 12,
                      color: "#71717a",
                      marginTop: 2,
                      display: "flex",
                    }}
                  >
                    {m.label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}
