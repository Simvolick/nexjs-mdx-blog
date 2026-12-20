import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import path from "node:path";

export const alt = "Klim Yadrintsev — Facebook and Instagram ads. ELYTS, Allure and Hong Kong Parkview.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Cover() {
  const font = await readFile(path.join(process.cwd(), "src/app/fonts/manrope-semibold.woff"));
  return new ImageResponse(
    <div style={{
      width: "100%", height: "100%", background: "#0a0b0c", color: "#f7f7f5", padding: "50px 72px",
      display: "flex", flexDirection: "column", justifyContent: "space-between", fontFamily: "Manrope",
    }}>
      <div style={{ display: "flex", fontSize: 35, justifyContent: "space-between", letterSpacing: "-1px" }}>
        <span>Klim Yadrintsev</span><span style={{ color: "#83edb3" }}>klimy.co</span>
      </div>
      <div style={{ display: "flex", flexDirection: "column", fontSize: 130, lineHeight: 1.06, letterSpacing: "-7px" }}>
        <span>Facebook &amp;</span>
        <span style={{ display: "flex" }}>Instagram ads<span style={{ color: "#83edb3" }}>.</span></span>
      </div>
      <div style={{ display: "flex", fontSize: 30, color: "#b1b2b7", letterSpacing: "-.5px", borderTop: "1px solid #444", paddingTop: 26 }}>
        ELYTS · Allure · Hong Kong Parkview
      </div>
    </div>,
    { ...size, fonts: [{ name: "Manrope", data: font, weight: 600, style: "normal" }] },
  );
}
