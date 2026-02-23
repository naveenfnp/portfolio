import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const size = { width: 64, height: 64 };
export const contentType = "image/png";

export default async function Icon() {
  const photoBuffer = await readFile(join(process.cwd(), "public", "sandeep.jpeg"));
  const photoBase64 = `data:image/jpeg;base64,${photoBuffer.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: 64,
          height: 64,
          display: "flex",
          borderRadius: "50%",
          overflow: "hidden",
          background: "#050505",
        }}
      >
        <img
          src={photoBase64}
          width={64}
          height={64}
          style={{ objectFit: "cover" }}
        />
      </div>
    ),
    { ...size }
  );
}
