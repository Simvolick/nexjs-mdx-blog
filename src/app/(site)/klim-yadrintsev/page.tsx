import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { AUTHOR, AUTHOR_PATH, PROFILES, SITE, jsonLd, person } from "@/content/site";
import { Arrow, Invitation } from "../site-header";

const title = "About Klim Yadrintsev | From ELYTS to Meta Ads";
const description = "I spent 15 years in fashion retail, founded ELYTS and led Querion.ai. Here’s how running my own shops shaped the way I manage Facebook and Instagram ads.";
export const metadata: Metadata = {
  title, description,
  alternates: { canonical: AUTHOR_PATH },
  openGraph: { type: "profile", title, description, url: AUTHOR_PATH, firstName: "Klim", lastName: "Yadrintsev" },
  twitter: { card: "summary_large_image", title, description },
};

export default function AuthorPage() {
  return (
    <>
      <article className="profile">
        <aside>
          <Image src="/klim-at-work.webp" width={1860} height={1240} unoptimized preload alt={AUTHOR} />
          <h2>{AUTHOR}</h2>
          <a href={PROFILES[0]}>LinkedIn <Arrow /></a>
          <a href={PROFILES[1]}>Instagram <Arrow /></a>
        </aside>
        <div className="essay">
          <h1>Hi, I’m Klim.</h1>
          <p className="lead">I spent 15 years in fashion retail. One thing I learned about Facebook ads came from the returns pile.</p>
          <p>Say you order the same dress in two sizes and send one back. My ad account can still show the value of both dresses. Only one of them paid for the ad.</p>
          <p>So when I sit down with a shop owner, I ask how much they keep from an order once the returns are in. That changes what we can afford to spend on the next customer.</p>

          <h2>Eight years at ELYTS</h2>
          <p>I founded <Link href="/#elyts">ELYTS</Link> in 2015 and ran it until 2023. I managed an annual advertising budget of $1 million and ran our Facebook campaigns myself.</p>
          <p>One summer we tried to bring back people who’d already browsed our shop. I could see how many came back to save a jacket or a pair of shoes. When it came time to decide what to spend the next week, I looked at the cost of a completed order.</p>
          <figure>
            <div className="archive">
              <Image src="/elyts-street.webp" width={358} height={576} alt="White tunic and jeans" unoptimized />
              <Image src="/elyts-tailoring.webp" width={358} height={540} alt="Summer blazer with white trainers" unoptimized />
              <Image src="/elyts-sport.webp" width={360} height={558} alt="Denim jacket and shorts" unoptimized />
            </div>
            <figcaption>Three looks from our ELYTS newsletter, 15 June 2020.</figcaption>
          </figure>
          <h2 id="elyts-messaging">Bringing shoppers back</h2>
          <p>Somebody who’d saved a jacket to their wish list had already told us what they liked. We could write to them about that jacket instead of sending everyone the same collection.</p>
          <p>We used email, WhatsApp and browser notifications at ELYTS. From March 2018 to December 2020, <a href="https://mindbox.ru/journal/cases/elyts/">Mindbox attributed an average of 25% of our online revenue</a> to those campaigns. That figure includes our regular newsletters and the messages we sent based on what each shopper did.</p>
          <h2>What shoppers searched for</h2>
          <p>My next job overlapped with ELYTS. From 2022 to 2025 I was CEO of Querion.ai, where we built search software for online stores. When you typed “navy blazer” into a shop’s search bar, we helped decide which products you’d see first.</p>

          <h2>Two shops, one summer</h2>
          <p>In June 2026 I ran <Link href="/#allure-video">a short film of a dress</Link> for Allure, our boutique in Saint-Jean-Cap-Ferrat. The ad opened a conversation on Instagram. For every $1 we spent on the ad, we made $10 in sales.</p>
          <p>That same summer I spent $673.21 advertising another shop of mine, Sfilato. Meta counted 1,333 link clicks between 23 June and 22 July. Shopify recorded zero orders from any source in the store report for 1 to 23 July.</p>
          <p>I still can’t tell you why nobody bought. I was running eight ad sets and hadn’t written down how much I was prepared to lose. Today I’d set that limit first, then pick up my phone and buy something from my own shop.</p>
          <Link className="read-on" href="/magazine/facebook-ads-clicks-but-no-sales">Read what happened at Sfilato →</Link>

          <h2>Taking on clients</h2>
          <p>“Ok, deep breath” is how I opened the <a href="https://www.linkedin.com/feed/update/urn:li:activity:7541066613308194816/">LinkedIn post</a> asking for introductions to business owners. After years of advertising my own shops, I was finally advertising myself.</p>
          <p>Today I write and run ads for small and mid-sized businesses. Some of the most interesting work starts after someone taps the ad. For a <Link href="/#hong-kong-badminton">badminton court in Hong Kong</Link>, that meant helping the club keep track of players asking about court times on WhatsApp.</p>
          <p>You can <Link href="/facebook-ads-agency">see what I do for clients</Link> or read my <Link href="/proposal">sample proposal for a jewellery shop</Link>. I write about my own campaigns in <Link href="/magazine">Klimy Magazine</Link>.</p>
        </div>
      </article>
      <Invitation />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd({
        "@type": "ProfilePage", url: SITE + AUTHOR_PATH, mainEntity: person,
      }) }} />
    </>
  );
}
