import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { bookingFrom, CALL, CALL_GIFT, INSTAGRAM_DM } from "@/content/site";

export function Figure({ src, alt, width, height, wide, small, children }: {
  src: string; alt: string; width: number; height: number; wide?: boolean; small?: boolean; children?: ReactNode;
}) {
  return (
    <figure className={["figure", wide && "wide", small && "small"].filter(Boolean).join(" ")}>
      <Image src={src} alt={alt} width={width} height={height} sizes={wide ? "(max-width: 1020px) 100vw, 980px" : "(max-width: 720px) 100vw, 680px"} />
      {children && <figcaption>{children}</figcaption>}
    </figure>
  );
}

export const KeyPoints = ({ children }: { children: ReactNode }) => (
  <aside className="key" aria-label="Key points"><h2>Key points</h2>{children}</aside>
);

export const Pull = ({ children }: { children: ReactNode }) => (
  <blockquote className="pull"><p>{children}</p></blockquote>
);

/** Horizontal bars drawn to scale. `rows`: [label, value, printed value]. */
export function Bars({ title, rows, strong = 0, note }: {
  title: string; rows: [string, number, string][]; strong?: number; note?: ReactNode;
}) {
  const largest = Math.max(...rows.map(([, value]) => value));
  return (
    <figure className="bars">
      <p className="chart-title">{title}</p>
      {rows.map(([label, value, printed], index) => (
        <div key={label} className={index === strong ? "row strong" : "row"}>
          <span>{label}</span>
          <span className="track">{value > 0 && <i style={{ width: `${(value / largest) * 76}%` }} />}<b>{printed}</b></span>
        </div>
      ))}
      {note && <figcaption>{note}</figcaption>}
    </figure>
  );
}

/** One line in the middle of a story for readers who already want help. */
export const Plug = ({ page = "magazine", children }: { page?: string; children: ReactNode }) => (
  <aside className="plug" aria-label="Work with Klim">
    <span>{children} <strong>{CALL_GIFT}</strong></span><a href={bookingFrom(page)}>{CALL}</a>
  </aside>
);

/** Closing service block on every story. The figures match the case studies on the homepage. */
export const Offer = ({ page, title, text }: { page: string; title: string; text: string }) => (
  <aside className="offer-box" aria-label="Work with Klim">
    <h2>{title}</h2>
    <p>{text}</p>
    <ul>
      <li><strong>$1M</strong>annual ad budget managed at ELYTS, the retailer I founded</li>
      <li><strong>10×</strong>return from one film for our boutique Allure: ten sales</li>
      <li><strong>12,438</strong>site visits from one Allure catalogue ad in five months</li>
    </ul>
    <p>I run the campaigns myself and plan the photos and video with you. The ad account stays yours, and I send you a short update once a week.</p>
    <p className="gift">The call is free. {CALL_GIFT}</p>
    <div><a className="go" href={bookingFrom(page)}>{CALL}</a><a href={INSTAGRAM_DM}>Message me on Instagram</a><Link href="/apply?start=1">Or start working with me</Link></div>
  </aside>
);
