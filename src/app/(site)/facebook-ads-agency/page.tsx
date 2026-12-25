import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { AUTHOR, AUTHOR_PATH, SITE, jsonLd, person } from "@/content/site";
import { Invitation } from "../site-header";

const title = "Facebook & Instagram Ads Management | Klim Yadrintsev";
const description = "I plan, write and run Meta ads for small businesses. See how we set a budget, what I need from you, what I report each week and a sample proposal.";
const path = "/facebook-ads-agency";
export const metadata: Metadata = {
  title, description,
  alternates: { canonical: path },
  openGraph: { type: "website", title, description, url: path, siteName: AUTHOR },
  twitter: { card: "summary_large_image", title, description },
};

export default function Agency() {
  return (
    <>
      <section className="pitch">
        <div>
          <h1>I’ll run your <em>Facebook and Instagram ads.</em></h1>
          <p className="lead">You’ll talk to me on the first call. I’m also the person who writes the copy, sets the budget with you and checks what sold.</p>
          <div className="actions">
            <Link className="button" href="/apply">Book a free call <span aria-hidden="true">→</span></Link>
            <Link href="/proposal">See a sample proposal</Link>
          </div>
        </div>
        <figure>
          <Image unoptimized src="/allure-magda-butrym.jpg" alt="A model on the quay in the Magda Butrym dress we advertised for Allure" width={1080} height={1920} preload />
          <figcaption><Link href="/#allure-video">The 24-second film I ran for Allure, June 2026 →</Link></figcaption>
        </figure>
      </section>

      <section className="spread">
        <h2>Before we spend anything</h2>
        <div className="essay">
          <p>I work directly with owners of businesses with up to 40 people. On our free 30-minute call, tell me about the last customer you’d love to have ten more of. What did they buy? How much was left after you delivered it?</p>
          <p>For a shop, I’ll ask about returns. For a business that takes bookings, I’ll ask how many people who enquire end up paying. We can look through your current ad account together.</p>
          <p>You’ll leave with a strategy you can use yourself, including which ads to keep, what to test first and how much to risk. Sometimes my advice is to hold off, especially if you’re still trying to make your first sale.</p>
        </div>
      </section>

      <section className="spread">
        <h2>What I take care of</h2>
        <div className="essay">
          <h3>Choosing what to advertise</h3>
          <p>At Allure, a shopper watching our dress film could tap to ask about stock. For the <Link href="/#allure-catalogue">catalogue ad</Link>, I wanted people to see the price of each piece and go straight to the shop. We’ll choose a next step that fits how your customers buy.</p>
          <h3>Writing and running the ads</h3>
          <p>You send photos, video and any ads you’ve run before. I write the copy, brief your designer and set up the campaigns in your account. I check that a test purchase registers or a message reaches the right person. You approve the ads and the spending limit before I switch them on.</p>
          <h3>Deciding what to change</h3>
          <p>Every week I send a short update with spend, sales and the next change I’m proposing. For bookings, we’ll go through the enquiries with whoever answers them. At <Link href="/#hong-kong-badminton">Hong Kong Parkview</Link> that meant following a WhatsApp conversation all the way into the club’s customer records.</p>
        </div>
      </section>

      <section className="spread">
        <h2>My fee and your budget</h2>
        <div className="essay">
          <p>I quote a monthly management fee in writing after we’ve talked. You pay Meta directly for the ads. I include both costs when we work out how many sales you’d need to cover the month.</p>
          <p>You keep the ad account, its history and your customer data. Your team supplies the photos and video. We agree separately on any design work you need.</p>
          <p>I can’t promise a return. We agree up front on how much we’re willing to spend before we stop and look at what happened.</p>
          <div className="actions">
            <Link className="button" href="/proposal">Try the sample proposal <span aria-hidden="true">→</span></Link>
            <Link href={AUTHOR_PATH}>My background</Link>
          </div>
        </div>
      </section>
      <Invitation />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd({
        "@type": "Service", "@id": SITE + path + "#service",
        name: "Facebook and Instagram ads for small businesses",
        serviceType: "Facebook and Instagram advertising management",
        description, url: SITE + path, provider: person,
        audience: { "@type": "BusinessAudience", name: "Small and medium businesses" },
      }) }} />
    </>
  );
}
