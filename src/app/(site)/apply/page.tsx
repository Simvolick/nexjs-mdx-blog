import type { Metadata } from "next";
import Link from "next/link";
import { SiteHeader } from "../site-header";
import { ApplyForm } from "./form";
import { CALL, CALL_GIFT, START } from "@/content/site";

export const metadata: Metadata = {
  title: "Book Your Free 30-Minute Ads Call | Klim Yadrintsev",
  description: "Tell me what you sell, what you spend on ads and what is going wrong. Then pick a time for a free 30-minute call and get a full ad strategy.",
  alternates: { canonical: "/apply" },
  // A form with nothing to read: useful to visitors, not to searchers.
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
          ? "Answer a few questions and pick a time for our first call. We’ll agree the plan and the price before I run anything."
          : `${CALL_GIFT} Answer a few questions and pick a time.`}</p>
        <ApplyForm start={start} />
        <p className="small">I use your answers to prepare for the call. See the <Link href="/privacy">privacy page</Link>.</p>
      </div>
    </main>
  );
}
