import type { Metadata } from "next";
import Link from "next/link";
import { AUTHOR, PROFILES, SITE } from "@/content/site";
import { Invitation } from "../site-header";
import { Target } from "./target";

const title = "Sample Meta Ads Proposal | Klim Yadrintsev";
const description = "A first month of Facebook and Instagram ads for a jewellery shop. Try your own budget and see how many orders would cover ad spend and management.";
export const metadata: Metadata = {
  title, description,
  alternates: { canonical: "/proposal" },
  openGraph: { type: "website", title, description, url: "/proposal", siteName: AUTHOR },
  twitter: { card: "summary_large_image", title, description },
};

export default function Proposal() {
  return (
    <>
      <article className="proposal">
        <div className="briefing">
          <p>Sample proposal from <Link href="/klim-yadrintsev">{AUTHOR}</Link></p>
          <h1>One month of ads <em>for a jewellery shop</em></h1>
          <div className="proposal-note">
            <p className="lead">When someone in your shop asks how big the hoops are, you can hold a pair up to your ear. I’d give people on Instagram the same view.</p>
            <p className="small">The shop and figures are examples. I quote your fee in writing after we talk.</p>
          </div>
        </div>
        <section className="spread">
          <div>
            <h2>How many orders would cover the cost?</h2>
            <p>Start with the amount left from an average order after the jewellery, packaging, delivery, payment fees and returns. Use that amount before advertising and management costs.</p>
            <p>The result tells us how many extra orders we need to break even on the campaign.</p>
          </div>
          <Target />
        </section>
        <section className="spread">
          <h2>What I’d put in the ad</h2>
          <div className="essay">
            <p>I’d ask you to film someone putting on one earring, turning her head and stepping back from the mirror. A close-up shows the clasp. The step back shows how the pair looks from across a table.</p>
            <p>For the second ad I’d use your existing product photo. Both ads would show the same pair at the same price and open the same product page. That gives us a way to compare the film with the photo.</p>
            <p>You supply the footage and approve the copy. I brief your designer, set up the ads on Facebook and Instagram and check that a test order shows up in your store and in Meta.</p>
          </div>
        </section>
        <section className="spread">
          <h2>When I’d pause</h2>
          <div className="essay">
            <p>My <Link href="/magazine/facebook-ads-clicks-but-no-sales">rule of thumb</Link> for this test is three times what one order leaves you, up to the budget you approved. With no orders at that point, I’ll pause both ads and check the path from the product page to payment with you.</p>
            <p>We’ll compare what we spent with the money left from new orders after returns. I’ll send you the figures each week with my recommendation on the next ad. We may well spend less than the full budget.</p>
            <Link className="read-on" href="/facebook-ads-agency">More about how I work →</Link>
          </div>
        </section>
        <div className="print-contact">
          <a href={SITE}>{AUTHOR} · klimy.co</a>
          <a href={PROFILES[0]}>linkedin.com/in/klim-yadrintsev</a>
        </div>
      </article>
      <Invitation />
    </>
  );
}
