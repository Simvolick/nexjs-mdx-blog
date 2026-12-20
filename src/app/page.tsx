import Image from "next/image";
import { Catalogue } from "./catalogue";
import { Case } from "./case";
import { Badminton } from "./badminton";
import { Prints } from "./prints";

const instagram = "https://www.instagram.com/klimyadrintsev/";
const linkedin = "https://www.linkedin.com/in/klim-yadrintsev/";
export const dynamic = "force-static";

function Arrow() {
  return <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true">
    <path d="M3 13 13 3M3.5 3H13v9.5" stroke="currentColor" fill="none" strokeWidth="1.45" />
  </svg>;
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
        <Case id="allure-catalogue" brand="Allure" topic="7,009 link clicks from one Instagram catalogue ad" date="Aug–Nov 2026"
          visual={<Catalogue />}>
          <h3>The cost of <em>a visit.</em></h3>
          <p>For Allure, a boutique in Saint-Jean-Cap-Ferrat, I opened the carousel with a full Sporty &amp; Rich look. A swipe brought up individual pieces from the live catalogue, each with a brand, a price and a link to shop.</p>
          <p>Clicks cost less on Facebook. But for every 100 link clicks, Meta counted 56 landing page views on Facebook and 74 on Instagram.</p>
          <table>
            <caption>Meta Ads · 1 Aug – 30 Nov 2026 · USD</caption>
            <thead>
              <tr><th scope="col">Same ad</th><th scope="col">Instagram</th><th scope="col">Facebook</th></tr>
            </thead>
            <tbody>
              <tr><th scope="row">Spend</th><td>$1,238.69</td><td>$1,558.26</td></tr>
              <tr><th scope="row">Link clicks</th><td>7,009</td><td>10,300</td></tr>
              <tr><th scope="row">Cost per click</th><td>$0.18</td><td>$0.15</td></tr>
              <tr><th scope="row">Landing page views</th><td>5,202</td><td>5,740</td></tr>
              <tr className="highlight"><th scope="row">Cost per page view</th><td>$0.24</td><td>$0.27</td></tr>
            </tbody>
          </table>
          <p>That made each landing page view 12% cheaper on Instagram.</p>
          <a href="https://alluresjcf.com/">Visit the boutique <Arrow /></a>
        </Case>
        <Case id="allure-video" brand="Allure" topic="From a Magda Butrym dress to Instagram DMs" date="Jun 2026"
          visual={
            <figure className="art video">
              <a className="reel" href="https://www.instagram.com/p/DZPuBhEAIIB/" aria-label="Watch the Allure ad on Instagram">
                <Image unoptimized src="/allure-magda-butrym.jpg" width={1080} height={1920}
                  alt="A white Magda Butrym dress at the marina." />
                <Image unoptimized src="/allure-portrait.webp" width={420} height={747} alt="The portrait shot from the same ad." />
                <Image unoptimized src="/allure-detail.webp" width={420} height={747} alt="A close-up of the gloves and the gathered fabric." />
                <span aria-hidden="true">▶</span>
              </a>
              <figcaption>Magda Butrym · Stills from the 24-second ad</figcaption>
            </figure>
          }>
          <h3>“Can I try it <em>at the boutique?”</em></h3>
          <p>In 24 seconds you see the whole dress, right down to the folds in the fabric. I wanted shoppers to be able to ask the boutique about it while the dress was still on screen.</p>
          <p>I set up the ad to open Instagram Direct with three questions a shopper could send in one tap.</p>
          <ul className="questions">
            <li>Can I find Magda Butrym in your physical stores?</li>
            <li>Do you offer international shipping?</li>
            <li>What is the return policy?</li>
          </ul>
          <p>Of the 719 plays that reached the end, 698 came from Facebook. Even there, the button led straight to Instagram, so Allure could answer everyone in one inbox.</p>
          <p className="source">Meta Ads · June 2026 · 12,859 people reached across both platforms</p>
          <a href="https://www.instagram.com/p/DZPuBhEAIIB/">Watch on Instagram <Arrow /></a>
        </Case>
        <Case id="elyts" brand="ELYTS" topic="Bringing shoppers back with Facebook retargeting" date="Jun–Jul 2020"
          visual={
            <figure className="art archive">
              <div className="spread">
                <Image unoptimized src="/elyts-street.webp" width={358} height={576} alt="ELYTS Street Casual, long white shirt and cropped jeans." />
                <Image unoptimized src="/elyts-sport.webp" width={360} height={558} alt="ELYTS Sport Casual, matching denim jacket and shorts." />
              </div>
              <figcaption>ELYTS archive · Summer lookbook, June 2020</figcaption>
            </figure>
          }>
          <h3>What brought <em>shoppers back?</em></h3>
          <p>I founded ELYTS and ran it for eight years. Facebook worked particularly well for bringing people back after they’d spent time looking through the collection.</p>
          <p>From 23 June to 3 July 2020, I ran a ten-day A/B test for past site visitors. We followed what happened after they came back, from viewing a piece and saving it to a wishlist through to cart, checkout and purchase.</p>
          <table>
            <caption>Eight Facebook receipts · 23 Jun – 2 Jul 2020 · USD</caption>
            <thead>
              <tr><th scope="col">Retargeting</th><th scope="col">Version A</th><th scope="col">Version B</th></tr>
            </thead>
            <tbody>
              <tr><th scope="row">Spend</th><td>$175.37</td><td>$174.43</td></tr>
              <tr><th scope="row">Impressions</th><td>17,160</td><td>17,476</td></tr>
              <tr><th scope="row">Cost per 1,000</th><td>$10.22</td><td>$9.98</td></tr>
            </tbody>
          </table>
          <p>Version B bought 316 more impressions for 94 cents less. To decide where to spend the next dollar, I’d compare the cost per order after taking returns into account.</p>
          <a href="https://elyts.ru/">Visit ELYTS <Arrow /></a>
        </Case>
        <Case id="hong-kong-badminton" brand="Badminton" topic="A first rally at Hong Kong Parkview" date="Ad concept"
          visual={<Badminton />}>
          <h3>Who books <em>the court?</em></h3>
          <p>Hong Kong Parkview can set up its multi-purpose court in Tai Tam for junior badminton on request. It’s an easy detail to miss if you’re a parent looking for something to do after school.</p>
          <p>I’d test two Instagram ads for member families. One leads with a child asking to keep playing. The other offers an after-school plan. I’d keep the image, audience and budget the same and change just the headline.</p>
          <dl className="plan">
            <div><dt>In the ad</dt><dd>Show how to request the junior court and mention that rackets are available to hire.</dd></div>
            <div><dt>On WhatsApp</dt><dd>Give parents a ready-to-send question. “Is the junior court free after school on Thursday?”</dd></div>
            <div><dt>At reception</dt><dd>Tag each enquiry by ad. Compare the cost per family that paid and played, then check who booked a second game.</dd></div>
          </dl>
          <p className="source">Independent campaign concept · Illustrative artwork</p>
          <a href="https://hongkongparkview.com/events/multipurpose-court/">Parkview court details <Arrow /></a>
        </Case>
      </section>
    </main>
  );
}
