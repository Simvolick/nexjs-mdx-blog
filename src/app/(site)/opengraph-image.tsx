import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import path from "node:path";

export const alt = "Klim Yadrintsev | Facebook and Instagram ads";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Cover() {
  const font = await readFile(path.join(process.cwd(), "src/app/fonts/manrope-semibold.woff"));
  const photo = await readFile(path.join(process.cwd(), "public/klim-yadrintsev.jpg"));
  return new ImageResponse(
    <div style={{
      width: "100%", height: "100%", background: "#fff", color: "#101112",
      display: "flex", alignItems: "center", justifyContent: "space-between", fontFamily: "Manrope",
    }}>
      <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", height: 510, paddingLeft: 56 }}>
        <div style={{ display: "flex", alignItems: "center", fontSize: 40, letterSpacing: "-2px", gap: 20 }}>
          <img src={`data:image/jpeg;base64,${photo.toString("base64")}`} width={110} height={110} style={{ borderRadius: 60 }} alt="" />
          Klim Yadrintsev
        </div>
        <div style={{ display: "flex", flexDirection: "column", fontSize: 102, lineHeight: 1, letterSpacing: "-4px" }}>
          <span>I run Facebook</span>
          <span>&amp; Instagram ads.</span>
        </div>
        <span style={{ fontSize: 32, letterSpacing: "-1px" }}>klimy.co</span>
      </div>
      <svg width="152" height="90" viewBox="0 0 54 30" fill="#111" style={{ position: "absolute", right: 54, top: 66 }}>
        <path d="M0 0h8v12L18 0h9L14 15l13 15H17L8 19v11H0zm24 0h9l6 11 6-11h9L43 19v11h-8V19z" />
      </svg>
      <svg width="210" height="22" viewBox="0 0 220 21" style={{ position: "absolute", left: 602, top: 459 }}>
        <path d="M5 16C38 8 132 -1 210 7L216 9C138 7 62 15 9 20Z" fill="#244fff" />
      </svg>
    </div>,
    { ...size, fonts: [{ name: "Manrope", data: font, weight: 600, style: "normal" }] },
  );
}
