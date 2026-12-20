import Image from "next/image";
import { Prints } from "./prints";

const instagram = "https://www.instagram.com/klimyadrintsev/";
const linkedin = "https://www.linkedin.com/in/klim-yadrintsev/";
export const dynamic = "force-static";

function Arrow() {
  return <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true">
    <path d="M3 13 13 3M3.5 3H13v9.5" stroke="currentColor" fill="none" strokeWidth="1.45" />
  </svg>;
}

function Case({ brand, topic, date, children }: {
  brand: string; topic: string; date: string; children: React.ReactNode;
}) {
  return (
    <details>
      <summary>
        <span className="brand">{brand}</span>
        <span className="topic">{topic}</span>
        <span className="date">{date}</span>
        <span className="plus" aria-hidden="true" />
      </summary>
      <div className="story">{children}</div>
    </details>
  );
}

export default function Home() {
  return (
    <main>
      <header>
        <div className="identity">
          <Image unoptimized src="/klim.webp" width="44" height="44" alt="" />
          Klim Yadrintsev
        </div>
        <nav aria-label="Profiles">
          <a href={instagram}>Instagram <Arrow /></a>
          <a href={linkedin}>LinkedIn <Arrow /></a>
        </nav>
      </header>

      <section className="intro" aria-labelledby="headline">
        <div className="pitch">
          <h1 id="headline">I run Facebook &amp;<br /><em>Instagram ads.</em></h1>
          <p>After 15 years in fashion retail, I help small and mid-sized businesses find new customers.</p>
          <p>We start with what you can afford to pay for a customer. I write the ads, run the tests and check in every week to see who actually bought.</p>
          <a className="contact" href="https://ig.me/m/klimyadrintsev">Message me on Instagram <Arrow /></a>
        </div>
        <Prints />
      </section>

      <section className="work" aria-labelledby="work">
        <h2 id="work">Selected work</h2>
        <Case brand="Allure" topic="7,009 link clicks from one Instagram catalogue ad" date="Aug–Nov 2026">
          <p>For Allure in Saint-Jean-Cap-Ferrat, I built a carousel from the boutique’s catalogue. Shoppers could see the brand, item and price before tapping through to the shop.</p>
          <p>On Instagram, Meta reported 7,009 link clicks for $1,238.69 in ad spend, about $0.18 per click. The same ad recorded 10,300 link clicks on Facebook.</p>
          <a href="https://alluresjcf.com/">Visit the boutique <Arrow /></a>
        </Case>
        <Case brand="Allure" topic="From a Magda Butrym dress to Instagram DMs" date="Jun 2026">
          <p>“Can I find this in the boutique?” I set up a video ad that let shoppers ask Allure about availability, international shipping or returns in a single tap.</p>
          <p>Across Facebook and Instagram, Meta reported 12,859 people reached and 719 plays to the end of the video.</p>
          <a href="https://www.instagram.com/p/DZPuBhEAIIB/">See the ad on Instagram <Arrow /></a>
        </Case>
        <Case brand="ELYTS" topic="Bringing shoppers back with Facebook retargeting" date="Jun–Jul 2020">
          <p>I founded ELYTS and ran it for eight years. Facebook worked particularly well for us when we wanted to bring shoppers back to the store.</p>
          <p>In one ten-day A/B test, I compared two retargeting campaigns for people who had already visited the site. We tracked product views, wishlists, carts, checkouts and purchases.</p>
          <a href="https://elyts.ru/">Visit ELYTS <Arrow /></a>
        </Case>
      </section>
    </main>
  );
}
