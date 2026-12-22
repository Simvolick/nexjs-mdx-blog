import type { Metadata } from "next";
import Link from "next/link";
import { SiteHeader } from "../site-header";
import { bookingFrom, CALL, CALL_GIFT, EMAIL, INSTAGRAM_DM, START } from "@/content/site";

export const metadata: Metadata = {
  title: "Book Your Free 30-Minute Ads Call | Klim Yadrintsev",
  description: "Pick a time for a free 30-minute call about your Facebook and Instagram ads, or send me a message. You get a full strategy for your ads.",
  alternates: { canonical: "/apply" },
  // Three links and nothing to read: useful to visitors, not to searchers.
  robots: { index: false, follow: true },
};

type Props = { searchParams: Promise<{ start?: string }> };

export default async function Apply({ searchParams }: Props) {
  const start = Boolean((await searchParams).start);
  return (
    <main>
      <SiteHeader quiet />
      <div className="apply">
        <h1>{start ? START : CALL}<span>.</span></h1>
        <p>{start
          ? "Pick a time for our first call, or write to me. We’ll agree the plan and the price before I run anything."
          : `${CALL_GIFT} Pick a time, or write to me if you’d like to ask something first.`}</p>
        <div className="ways">
          <a className="button" href={bookingFrom(start ? "start" : "apply")}>Choose a time</a>
          <a className="button plain" href={INSTAGRAM_DM}>Message me on Instagram</a>
          {EMAIL && <a className="button plain" href={`mailto:${EMAIL}`}>Email {EMAIL}</a>}
        </div>
        <h2>What to tell me</h2>
        <p>What you sell, what you spend on ads now and what is going wrong. A link to your website or Instagram helps, because I can look at it before we talk.</p>
        <p className="small">See the <Link href="/privacy">privacy page</Link> for what happens to your details.</p>
      </div>
    </main>
  );
}
