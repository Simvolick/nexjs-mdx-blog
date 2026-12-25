import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { Player } from "@/components/player";
import { bookingFrom, CALL, CALL_GIFT, INSTAGRAM_DM, INSTAGRAM } from "@/content/site";
import { embedUrl, findVideo, posterOf, watchUrl } from "@/content/videos";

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

/** The short video a story grew out of, with its words for people who can’t play sound. */
export function Video({ id, children }: { id: string; children?: ReactNode }) {
  const { title, seconds, transcript } = findVideo(id);
  return (
    <aside className="video" aria-label="Video">
      <Player title={title} poster={posterOf(id)} watch={watchUrl(id)} embed={embedUrl(id)} />
      <div>
        <h2>{title}</h2>
        <p className="length">{seconds} seconds, with sound</p>
        {children && <div className="about">{children}</div>}
        <p className="links"><a href={watchUrl(id)}>Watch on YouTube</a><a href={INSTAGRAM}>Follow me on Instagram</a></p>
        <details>
          <summary>Read what I say in the video</summary>
          {transcript.map((text) => <p key={text}>{text}</p>)}
        </details>
      </div>
    </aside>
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
      <li><Link href="/#elyts"><strong>$1M</strong>annual ad budget I managed at ELYTS, the retailer I founded</Link></li>
      <li><Link href="/#allure-video"><strong>10×</strong>return on ad spend for Allure’s Magda Butrym campaign in June 2026</Link></li>
      <li><Link href="/klim-yadrintsev#elyts-messaging"><strong>25%</strong>of ELYTS online revenue attributed to customer messaging on average, 2018–2020</Link></li>
    </ul>
    <p>I’ll show you how I’d write an ad for one specific customer and test whether it brings in more orders per 1,000 visitors.</p>
    <p className="gift">{CALL_GIFT}</p>
    <div><a className="go" href={bookingFrom(page)}>{CALL}</a><a href={INSTAGRAM_DM}>Message me on Instagram</a><Link href="/apply?start=1">Start working with me</Link></div>
  </aside>
);
