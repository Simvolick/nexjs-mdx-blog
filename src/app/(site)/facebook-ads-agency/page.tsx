import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { SiteHeader } from "../site-header";
import { articlePath, articles } from "@/content/articles";
import { CALL, CALL_GIFT, jsonLd, person, SITE } from "@/content/site";

const title = "Facebook Ads Agency for Small Business | Klim Yadrintsev";
const description = "Facebook and Instagram ads run for you by a founder who managed a $1M annual ad budget at his own company. Free 30-minute call with a full ad strategy.";
export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/facebook-ads-agency" },
  openGraph: { type: "website", title, description, url: "/facebook-ads-agency", siteName: "Klim Yadrintsev" },
  twitter: { card: "summary_large_image", title, description },
};

const questions = [
  ["Do you only work with shops?", "No, though retail is where I have the most experience, fifteen years of it. I’ve also set up click-to-WhatsApp ads for the badminton court at Hong Kong Parkview, so I can help if you take bookings or enquiries."],
  ["I had a bad experience with an agency. What is different here?", "I run the ads myself, so you’re always talking to the person who works in the account. The ad account, the data and the logins are in your name from the first day, and if you leave you keep them."],
  ["What do you need from me?", "I need access to the ad account, your margin, and photos or video from the business. After that I send you a short message once a week."],
  ["What does it cost?", "It depends on what you spend on ads and how many new ads you need. I’ll send you a price in writing after the call."],
  ["How much should I spend on Meta ads to start?", "We’ll work that out on the call from your margin and return rate. It has to be money you can afford to lose, and if the sums don’t work yet I’ll tell you to wait."],
  ["Can you guarantee a return?", "No. What I can do is tell you before we start roughly what a test will cost and when we’d stop it."],
];

export default function Agency() {
  const reading = articles.slice(0, 4);
  return (
    <main className="offer">
      <SiteHeader />
      <section className="pitch">
        <div>
        <h1>Facebook and Instagram ads for small businesses<span>.</span></h1>
        <p>I founded a fashion retailer and managed its $1M annual ad budget. Now I run Meta ads for small companies, and I still judge them by what each sale costs.</p>
        <div className="choices"><Link className="button" href="/apply">{CALL}</Link><Link href="/apply?start=1">Or start working with me</Link></div>
        <p className="small">{CALL_GIFT} For businesses with up to 40 people.</p>
        </div>
        <figure>
          <Image src="/allure-magda-butrym.jpg" alt="Model in a white Magda Butrym dress on a yacht quay" width={1080} height={1920} preload sizes="(max-width: 900px) 1px, 340px" />
          <figcaption>From a film I ran for our own boutique, Allure: ten sales at a 10× return.</figcaption>
        </figure>
      </section>

      <section className="numbers" aria-label="Results">
        <Link href="/#elyts"><strong>$1M</strong><span>Annual ad budget I managed as founder of ELYTS, at about 5% of revenue</span></Link>
        <Link href="/#allure-video"><strong>10×</strong><span>Return on ad spend for Allure from one 24-second dress film: ten sales</span></Link>
        <Link href="/#allure-catalogue"><strong>+129%</strong><span>More site visits per 1,000 impressions on Instagram than Facebook, same ad</span></Link>
      </section>

      <section>
        <h2>Who this is for</h2>
        <div className="cases">
          <div><h3>You don’t want to do it yourself</h3><p>Ads Manager takes time you probably don’t have. I do the work and send you a short message once a week with what we spent and what came in, plus anything I’m changing.</p></div>
          <div><h3>An agency let you down</h3><p>I’ll start by going through the account they left behind. If some of it is worth keeping, we’ll keep it.</p></div>
          <div><h3>Your ads are running but you get few customers</h3><p>I’ll look at where people drop out. It could be the ad, but it could also be the page, the price or how long they wait for a reply.</p></div>
        </div>
      </section>

      <section className="split">
        <h2>What I do</h2>
        <div className="rows">
          <div><h3>The ad account</h3><p>I look after the campaigns, budgets, catalogue and tracking. I keep the number of campaigns low so it’s easy to see where the money went.</p></div>
          <div><h3>The ads themselves</h3><p>I decide which product to show, how the video opens and what the text says. You take the photos and video, and I’ll tell you what I need.</p></div>
          <div><h3>What happens after the click</h3><p>I look at how your Instagram and WhatsApp messages get answered, and whether enquiries are followed up in your CRM.</p></div>
        </div>
      </section>

      <section className="split">
        <h2>How it starts</h2>
        <ol className="steps">
          <li><h3>Tell me about the business</h3><p>Book a call or message me on Instagram. Say what you sell, what you spend on ads and what is going wrong.</p></li>
          <li><h3>We talk for 30 minutes</h3><p>You share your screen and we go through the ad account, your margin, your returns and what a sale costs you.</p></li>
          <li><h3>You get a full strategy</h3><p>It says which ads to stop, and what to test first and with how much money. You can use it whether or not you hire me.</p></li>
          <li><h3>We start only if the sums work</h3><p>If I don’t think ads can pay for themselves yet, I won’t offer to run them.</p></li>
        </ol>
      </section>

      <section>
        <div className="fit">
          <div><h3>A good fit</h3><ul><li>You own or run a company of up to 40 people</li><li>Strangers already buy from you or book with you</li><li>You know your margin, or can work it out</li><li>Somebody can take photos or video now and then</li></ul></div>
          <div><h3>Not yet</h3><ul><li>Nobody has bought from you yet</li><li>Losing the test budget would hurt the business</li><li>You want a guaranteed return</li><li>You need someone to post on your page every day</li></ul></div>
        </div>
      </section>

      {reading.length > 0 && (
        <section>
          <h2>Some things I’ve written</h2>
          <div className="stories">
            {reading.map((article) => (
              <Link key={article.slug} href={articlePath(article.slug)}>{article.title}<small>{article.dek}</small></Link>
            ))}
          </div>
        </section>
      )}

      <section className="split">
        <h2>Common questions</h2>
        <div className="rows">
          {questions.map(([question, answer]) => <div key={question}><h3>{question}</h3><p>{answer}</p></div>)}
        </div>
      </section>

      <section>
        <h2>If you’d like me to look at your ads</h2>
        <p style={{ margin: "18px 0 28px" }}>The call takes half an hour and it’s free. {CALL_GIFT}</p>
        <div className="choices"><Link className="button" href="/apply">{CALL}</Link><Link href="/apply?start=1">Or start working with me</Link></div>
      </section>

      <footer><Link href="/">Selected work</Link><Link href="/privacy">Privacy</Link></footer>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd({
        "@type": "Service",
        "@id": `${SITE}/facebook-ads-agency#service`,
        name: "Facebook and Instagram ads for small businesses",
        serviceType: "Facebook advertising management",
        description,
        url: `${SITE}/facebook-ads-agency`,
        provider: person,
        audience: { "@type": "BusinessAudience", name: "Small and medium businesses" },
      }) }} />
    </main>
  );
}
