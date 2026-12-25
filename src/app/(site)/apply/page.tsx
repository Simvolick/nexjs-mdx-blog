import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { bookingFrom, EMAIL, INSTAGRAM_DM, PROFILES, START } from "@/content/site";
import { Arrow } from "../site-header";

export const metadata: Metadata = {
  title: "Book a Free 30-Minute Ads Call | Klim Yadrintsev",
  description: "Choose a time to go over your Facebook and Instagram ads with Klim Yadrintsev or send a link to your business on Instagram or LinkedIn.",
  alternates: { canonical: "/apply" },
  robots: { index: false, follow: true },
};

type Props = { searchParams: Promise<{ start?: string }> };

export default async function Apply({ searchParams }: Props) {
  const start = (await searchParams).start === "1";
  return (
    <section className="apply">
      <aside>
        <Image src="/klim-yadrintsev.jpg" width={210} height={210} unoptimized alt="" />
        <div>
          <Link href="/klim-yadrintsev">Klim Yadrintsev <Arrow /></Link>
          <p>I founded ELYTS and managed its $1M annual ad budget.</p>
        </div>
      </aside>
      <div className="essay">
        <h1>{start ? START : "Book a call with me"}</h1>
        <p className="lead">{start
          ? "We’ll agree on a plan and a price in writing before I run anything."
          : "Bring one ad or a link to your business. In 30 minutes, we’ll work out who to reach, what to say to them and how much you can spend to win a customer. The call is free."}</p>
        <a className="button" href={bookingFrom(start ? "start" : "apply")}>Choose a time <Arrow /></a>
        <h2>Prefer to write?</h2>
        <p>Tell me what you sell and who usually buys it. A couple of lines is plenty.</p>
        <div className="actions">
          <a href={INSTAGRAM_DM}>Message me on Instagram <Arrow /></a>
          <a href={PROFILES[0]}>Find me on LinkedIn <Arrow /></a>
          {EMAIL && <a href={`mailto:${EMAIL}`}>Email {EMAIL}</a>}
        </div>
        <p className="small"><Link href="/privacy">How I use your details</Link></p>
      </div>
    </section>
  );
}
