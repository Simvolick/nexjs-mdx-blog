import Image from "next/image";
import Link from "next/link";
import { Gallery, type Photo } from "./gallery";
import { Case } from "./case";
import { jsonLd, person, publisher, website } from "@/content/site";

export const dynamic = "force-static";

const instagram = "https://www.instagram.com/klimyadrintsev/";
const linkedin = "https://www.linkedin.com/in/klim-yadrintsev/";
const contact = "https://ig.me/m/klimyadrintsev";

const looks: Photo[] = [
  { src: "/elyts-street.webp", width: 358, height: 576, alt: "White tunic and cropped denim from the ELYTS collection." },
  { src: "/elyts-tailoring.webp", width: 358, height: 540, alt: "A summer blazer from ELYTS." },
  { src: "/elyts-sport.webp", width: 360, height: 558, alt: "The ELYTS denim look." },
];

const film: Photo[] = [
  { src: "/allure-magda-butrym.jpg", width: 1080, height: 1920, alt: "The Magda Butrym dress at the marina." },
  { src: "/allure-portrait.webp", width: 420, height: 747, alt: "Portrait from the Allure ad." },
  { src: "/allure-detail.webp", width: 420, height: 747, alt: "A close-up of the gloves and gathered fabric." },
];

const collection: Photo[] = [
  { src: "/allure-catalogue.jpg", width: 768, height: 1109, alt: "Sporty & Rich look used for the opening card." },
  { src: "/allure-tee.webp", width: 768, height: 1109, alt: "T-shirt from the Allure catalogue." },
  { src: "/allure-shorts.webp", width: 768, height: 1109, alt: "Shorts from the Allure catalogue." },
];

function Arrow() {
  return <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true">
    <path d="M3 13 13 3M3.5 3H13v9.5" stroke="currentColor" fill="none" strokeWidth="1.55" />
  </svg>;
}

function Metric({ value, label }: { value: string; label: string }) {
  return <span className="metric"><strong>{value}</strong><span>{label}</span></span>;
}

export default function Home() {
  return (
    <main>
      <header>
        <a className="identity" href={instagram}>
          <Image unoptimized src="/klim.webp" width={44} height={44} alt="" />
          Klim Yadrintsev
        </a>
        <nav aria-label="Main">
          <Link className="read-link" href="/magazine">Magazine</Link>
          <a className="social" href={linkedin}>LinkedIn <Arrow /></a>
          <Link className="contact" href="/apply">Book a call</Link>
        </nav>
      </header>

      <section className="intro" aria-labelledby="headline">
        <h1 id="headline">Facebook &amp;<br />Instagram ads<span>.</span></h1>
        <p>I spent 15 years in fashion retail, eight of them running ELYTS. Now I run Meta ads for other business owners.</p>
      </section>

      <section className="work" aria-label="Case studies">
        <Case id="elyts" brand="ELYTS" category="Fashion retail"
          result={<>
            <Metric value="$1M+" label="Total ad spend" />
            <Metric value="≈5%" label="Of revenue spent on ads" />
          </>}
          line="I founded ELYTS and managed a $1M annual ad budget. We tracked cost per sale."
          visual={
            <span className="looks">
              {looks.map(photo => (
                <span key={photo.src}><Image unoptimized src={photo.src} alt={photo.alt} width={photo.width} height={photo.height} loading="eager" /></span>
              ))}
            </span>
          }>
          <div className="context">
            <h2>Founder &amp; CEO</h2>
            <p>ELYTS · 2015–2023</p>
            <a href="https://elyts.ru/">Visit ELYTS <Arrow /></a>
            <Gallery photos={looks} title="ELYTS · Summer 2020" />
          </div>
          <div>
            <h2>What we tested</h2>
            <p>We tested Facebook retargeting on past visitors and tracked what they did when they came back, from saving an item to placing an order.</p>
          </div>
          <div>
            <h2>How we measured it</h2>
            <p>Our cost per acquisition (CPA) was ad spend divided by completed sales. Across ELYTS, about $5 of every $100 in revenue went to ads.</p>
          </div>
        </Case>

        <Case id="allure-video" brand="Allure" category="Magda Butrym"
          result={<>
            <Metric value="10" label="Sales" />
            <Metric value="10×" label="Return on ad spend" />
          </>}
          line="We used a 24-second video of the dress to bring shoppers into Allure’s Instagram inbox."
          visual={
            <span className="film">
              {film.map(photo => (
                <span key={photo.src}><Image unoptimized src={photo.src} alt={photo.alt} width={photo.width} height={photo.height} /></span>
              ))}
            </span>
          }>
          <div className="context">
            <h2>Video ad</h2>
            <p>Allure · June 2026</p>
            <a href="https://www.instagram.com/p/DZPuBhEAIIB/">Watch the film <Arrow /></a>
            <Gallery photos={film} title="Magda Butrym · Film stills" />
          </div>
          <div>
            <h2>Where the ad sent people</h2>
            <p>We ran the film on Facebook and Instagram. Both opened Instagram Direct with a choice of questions about stock, shipping or returns.</p>
          </div>
          <div>
            <h2>Sales and acquisition costs</h2>
            <p>For every $100 in sales revenue from the campaign, we spent $10 on customer acquisition.</p>
          </div>
        </Case>

        <Case id="allure-catalogue" brand="Allure" category="Catalogue ads"
          result={<>
            <Metric value="+129%" label="Visits per 1,000 impressions" />
            <Metric value="12,438" label="Total landing page views" />
          </>}
          line="The same ad brought 29 visits per 1,000 impressions on Instagram and 13 on Facebook."
          visual={
            <span className="collection">
              {collection.map(photo => (
                <span key={photo.src}><Image unoptimized src={photo.src} alt={photo.alt} width={photo.width} height={photo.height} /></span>
              ))}
            </span>
          }>
          <div className="context">
            <h2>Meta Ads</h2>
            <p>24 Jul – 19 Dec 2026</p>
            <a href="https://alluresjcf.com/">Visit Allure <Arrow /></a>
            <Gallery photos={collection} title="Allure · Opening look and catalogue examples" />
          </div>
          <div>
            <h2>How the ad worked</h2>
            <p>We opened with a Sporty &amp; Rich outfit. Shoppers could swipe to see individual products, prices and links to the shop.</p>
          </div>
          <div className="comparison">
            <h2>Landing page views per 1,000 impressions</h2>
            <div><span>Instagram</span><i /><b>28.86</b></div>
            <div><span>Facebook</span><i /><b>12.59</b></div>
          </div>
        </Case>

        <Case id="hong-kong-badminton" brand="Hong Kong Parkview" category="Badminton"
          result={<span className="route">WhatsApp <span aria-hidden="true">→</span> CRM</span>}
          line="We sent badminton enquiries straight to WhatsApp and improved follow-up in the club’s CRM."
          visual={
            <span className="court">
              <Image unoptimized src="/badminton-hong-kong.webp" width={1122} height={1402} alt="Illustration of a badminton player returning a shot on a green court." />
            </span>
          }>
          <div className="context">
            <h2>Lead generation</h2>
            <p>Tai Tam · Hong Kong</p>
            <p className="image-note">Badminton illustration</p>
            <a href="https://hongkongparkview.com/events/multipurpose-court/">View the court <Arrow /></a>
          </div>
          <div>
            <h2>Click-to-WhatsApp ads</h2>
            <p>We set up the Meta ads so players could tap once to ask Parkview about the court on WhatsApp.</p>
          </div>
          <div>
            <h2>Following up enquiries</h2>
            <p>We adjusted how the team tracked new enquiries in the CRM and followed up with players after the first chat.</p>
          </div>
        </Case>
      </section>

      <footer>
        <Link href="/facebook-ads-agency">How I work <Arrow /></Link>
        <a className="talk" href={contact}>Message me on Instagram <Arrow /></a>
        <a href={linkedin}>LinkedIn <Arrow /></a>
      </footer>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd({ "@graph": [website, publisher, person] }) }} />
    </main>
  );
}
