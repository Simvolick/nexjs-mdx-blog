import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import path from "node:path";

export const alt = "Klim Yadrintsev | Facebook and Instagram ads";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Cover() {
  const font = await readFile(path.join(process.cwd(), "src/app/fonts/manrope-semibold.woff"));
  const photo = await readFile(path.join(process.cwd(), "public/klim-yadrintsev.jpg"));
  const film = await readFile(path.join(process.cwd(), "public/allure-magda-butrym.jpg"));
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
        <div style={{ display: "flex", flexDirection: "column", fontSize: 98, lineHeight: 1, letterSpacing: "-6px" }}>
          <span>I run Facebook</span>
          <span>&amp; Instagram ads.</span>
        </div>
        <span style={{ fontSize: 32, letterSpacing: "-1px" }}>klimy.co</span>
      </div>
      <img src={`data:image/jpeg;base64,${film.toString("base64")}`} width={355} height={630} alt="" />
    </div>,
    { ...size, fonts: [{ name: "Manrope", data: font, weight: 600, style: "normal" }] },
  );
}
