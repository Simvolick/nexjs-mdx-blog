import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import path from "node:path";

export const alt = "Klim Yadrintsev — Facebook and Instagram ads";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Cover() {
  const fonts = path.join(process.cwd(), "src/app/fonts");
  const [normal, italic] = await Promise.all([
    readFile(path.join(fonts, "instrument-serif-latin-400-normal.woff")),
    readFile(path.join(fonts, "instrument-serif-latin-400-italic.woff")),
  ]);
  return new ImageResponse(
    <div style={{
      width: "100%", height: "100%", background: "#faf9f5", color: "#1d1c1a", padding: "58px 84px",
      display: "flex", flexDirection: "column", justifyContent: "space-between", fontFamily: "Instrument",
    }}>
      <div style={{ display: "flex", fontSize: 54, justifyContent: "space-between" }}>
        <span>Klim Yadrintsev</span><span>klimy.co</span>
      </div>
      <div style={{ display: "flex", flexDirection: "column", fontSize: 160, lineHeight: 1.01, letterSpacing: "-5px" }}>
        <span>I run Facebook &amp;</span>
        <span style={{ fontStyle: "italic", color: "#2045b5" }}>Instagram ads.</span>
      </div>
    </div>,
    {
      ...size,
      fonts: [
        { name: "Instrument", data: normal, style: "normal" },
        { name: "Instrument", data: italic, style: "italic" },
      ],
    },
  );
}
