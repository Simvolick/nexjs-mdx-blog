import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import path from "node:path";

export const alt = "Klim Yadrintsev | Facebook and Instagram ads";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Cover() {
  const font = await readFile(path.join(process.cwd(), "src/app/fonts/manrope-semibold.woff"));
  const photo = await readFile(path.join(process.cwd(), "src/app/klim-share.jpg"));
  return new ImageResponse(
    <div style={{
      width: "100%", height: "100%", background: "#faf9f5", color: "#211f1b", padding: 65,
      display: "flex", alignItems: "center", justifyContent: "space-between", fontFamily: "Manrope",
    }}>
      <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", height: 500 }}>
        <span style={{ fontSize: 36, letterSpacing: "-2px" }}>klimy.co</span>
        <div style={{ display: "flex", flexDirection: "column", fontSize: 108, lineHeight: 1.05, letterSpacing: "-6px" }}>
          <span>Klim</span>
          <span style={{ color: "#973923" }}>Yadrintsev</span>
        </div>
        <span style={{ fontSize: 36, letterSpacing: "-1px" }}>Facebook &amp; Instagram ads</span>
      </div>
      {/* ImageResponse embeds the local JPEG at build time. */}
      <img src={`data:image/jpeg;base64,${photo.toString("base64")}`} width={500} height={500} alt="" />
    </div>,
    { ...size, fonts: [{ name: "Manrope", data: font, weight: 600, style: "normal" }] },
  );
}
