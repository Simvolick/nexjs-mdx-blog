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
          <Image src="/klim.webp" width={800} height={800} unoptimized preload alt={AUTHOR} />
          <h2>{AUTHOR}</h2>
          <a href={PROFILES[0]}>LinkedIn <Arrow /></a>
          <a href={PROFILES[1]}>Instagram <Arrow /></a>
        </aside>
        <div className="essay">
          <h1>Hi, I’m <em>Klim.</em></h1>
          <p className="lead">I spent 15 years in fashion retail. You can learn a lot about advertising from a dress that comes back in the post.</p>
          <p>Say you order the same dress in two sizes and send one back. The purchase value in my ad account can still include both dresses. Only one of them paid for the ad.</p>
          <p>That’s why I ask shop owners how much they keep on an order once the returns are in. It changes what we can afford to pay for the next customer.</p>

          <h2>Eight years at ELYTS</h2>
          <p>I founded <Link href="/#elyts">ELYTS</Link> in 2015 and ran it until 2023. We had a million dollars a year to spend on advertising. I ran Facebook ads for the shop and had to decide how much of that budget to put back into them.</p>
          <p>One summer we ran a test to bring back people who’d already visited us. We could see who came back and saved an item. To work out what a sale cost, we counted the orders people actually completed.</p>
          <figure>
            <div className="archive">
              <Image src="/elyts-street.webp" width={358} height={576} alt="White tunic and jeans" unoptimized />
              <Image src="/elyts-tailoring.webp" width={358} height={540} alt="Summer blazer with white trainers" unoptimized />
              <Image src="/elyts-sport.webp" width={360} height={558} alt="Denim jacket and shorts" unoptimized />
            </div>
            <figcaption>Three looks from our ELYTS newsletter, 15 June 2020.</figcaption>
          </figure>
          <p>For a while I had two jobs. From 2022 to 2025 I was also CEO of Querion.ai. We built search software for online stores. Say you type “navy blazer” into a shop’s search bar. We worked on which products you’d see and in what order.</p>

          <h2>Two shops, one summer</h2>
          <p>In June 2026 I ran <Link href="/#allure-video">a short film of a dress</Link> for Allure, our boutique in Saint-Jean-Cap-Ferrat. The ad opened a conversation on Instagram. Ten sales brought in ten times what we spent on ads.</p>
          <p>That same summer I spent $673.21 advertising another shop of mine, Sfilato. Meta counted 1,333 link clicks between 23 June and 22 July. Shopify recorded zero orders from any source in the store report for 1 to 23 July.</p>
          <p>I still can’t tell you why nobody bought. I was running eight ad sets and hadn’t written down how much I was prepared to lose. Today I’d set that limit first, then pick up my phone and buy something from my own shop.</p>
          <Link className="read-on" href="/magazine/facebook-ads-clicks-but-no-sales">Read what happened at Sfilato →</Link>

          <h2>“Ok, deep breath”</h2>
          <p>That’s how I started the <a href="https://www.linkedin.com/feed/update/urn:li:activity:7541066613308194816/">LinkedIn post</a> where I asked people to introduce me to business owners who needed help with ads. I’d been in e-commerce for 15 years and I still found that post scary to write.</p>
          <p>Today I write and run Facebook and Instagram ads for small and mid-sized businesses. Some customers need to ask a question before they’ll book. For a <Link href="/#hong-kong-badminton">badminton court in Hong Kong</Link>, we sent players straight to the club on WhatsApp.</p>
          <p>I write about this work in <Link href="/magazine">Klimy Magazine</Link>. I give dates for my own figures, link to other people’s research and mark corrections on the article. You’ll also see an invitation to <Link href="/facebook-ads-agency">work with me</Link> in each article.</p>
        </div>
      </article>
      <Invitation />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd({
        "@type": "ProfilePage", url: SITE + AUTHOR_PATH, mainEntity: person,
      }) }} />
    </>
  );
}
