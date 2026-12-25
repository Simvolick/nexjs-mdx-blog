import Image from "next/image";
import Link from "next/link";
import { Player } from "@/components/player";
import { embedUrl, findVideo, posterOf, videoSchema, watchUrl } from "@/content/videos";
import { Gallery, type Photo } from "./gallery";
import { Showcase } from "./showcase";
import { Case } from "./case";
import { Arrow, Invitation } from "./site-header";
import { AUTHOR_PATH, PROFILES, SITE, jsonLd, person, publisher, website } from "@/content/site";

export const dynamic = "force-static";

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

function Metric({ value, label }: { value: string; label: string }) {
  return <span className="metric"><strong>{value}</strong><span>{label}</span></span>;
}

function Artwork({ kind, photos }: { kind: string; photos: Photo[] }) {
  return (
    <span className={kind}>
      {photos.map(photo => (
        <span key={photo.src}>
          <Image unoptimized src={photo.src} alt={photo.alt} width={photo.width} height={photo.height}
            loading={kind === "looks" ? "eager" : "lazy"} />
        </span>
      ))}
    </span>
  );
}

const court = (
  <span className="court">
    <Image unoptimized src="/parkview-court.svg" width={960} height={540} alt="Drawing of a badminton racket and shuttle on a green court." />
  </span>
);

const projects = [
  { id: "elyts", title: "ELYTS", caption: "We spent about $5 on ads for every $100 in revenue.",
    artwork: <Artwork kind="looks" photos={looks} /> },
  { id: "allure-video", title: "Allure", caption: "10 sales from a 24-second ad for a Magda Butrym dress.",
    artwork: <Artwork kind="film" photos={[film[2], film[0], film[1]]} /> },
  { id: "hong-kong-badminton", title: "Hong Kong Parkview", caption: "From an ad to a conversation about booking a badminton court.",
    artwork: court },
  { id: "allure-catalogue", title: "Allure", caption: "12,438 landing page views from one catalogue on Facebook and Instagram.",
    artwork: <Artwork kind="collection" photos={collection} /> },
];

// The full transcript is available in the related story.
const short = "FJiD2yY2GZM";
const video = findVideo(short);

export default function Home() {
  return (
    <>
      <section className="intro" aria-labelledby="name">
        <h1 id="name">I run Facebook <br />&amp; Instagram <span>ads.<svg viewBox="0 0 220 21" fill="none" preserveAspectRatio="none" aria-hidden="true">
          <path d="M5 16C38 8 132 -1 210 7L216 9C138 7 62 15 9 20Z" fill="currentColor" />
        </svg></span></h1>
        <div className="hello">
          <Link href={AUTHOR_PATH} className="avatar">
            <Image src="/klim-yadrintsev.jpg" width={1040} height={1040} unoptimized preload alt="About Klim Yadrintsev" />
          </Link>
          <p>I’m Klim Yadrintsev. I managed a $1M annual ad budget at ELYTS, the fashion retailer I founded. Now I work with small businesses.</p>
          <div className="actions">
            <Link href="/facebook-ads-agency">Work with me <Arrow /></Link>
            <a href={PROFILES[0]}>LinkedIn <Arrow /></a>
          </div>
        </div>
      </section>

      <Showcase projects={projects} />

      <section id="work" className="work" aria-labelledby="selected">
        <div className="section-head">
          <h2 id="selected">Selected work</h2>
          <Link href={AUTHOR_PATH}>More about me <Arrow /></Link>
        </div>
        <Case id="elyts" brand="ELYTS" category="Founder & CEO, 2015–2023"
          result={<>
            <Metric value="$1M+" label="Total ad spend" />
            <Metric value="≈5%" label="Of revenue spent on ads" />
          </>}
          line="I managed a $1M annual ad budget. To work out our cost per sale, we divided what we spent on ads by the number of completed orders."
          visual={<Artwork kind="looks" photos={looks} />}>
          <div className="context">
            <h2>Founder &amp; CEO</h2>
            <p>ELYTS · 2015–2023</p>
            <a href="https://elyts.ru/">Visit ELYTS <Arrow /></a>
            <Gallery photos={looks} title="ELYTS · Summer 2020" />
          </div>
          <div>
            <h2>What we tested</h2>
            <p>From 23 June to 3 July 2020 we tested Facebook ads for people who’d already visited ELYTS. We tracked what they did when they came back, from saving an item to placing an order.</p>
          </div>
          <div>
            <h2>How we measured it</h2>
            <p>For cost per acquisition (CPA) we counted completed sales. The 5% figure answers a different question. It tells you how much of the retailer’s revenue we spent on advertising across all channels.</p>
          </div>
        </Case>

        <Case id="allure-video" brand="Allure" category="Magda Butrym"
          result={<>
            <Metric value="10" label="Sales" />
            <Metric value="10×" label="Return on ad spend" />
          </>}
          line="I ran a 24-second film of a Magda Butrym dress for our boutique in Saint-Jean-Cap-Ferrat. Shoppers could ask us about their size right from the ad."
          visual={<Artwork kind="film" photos={film} />}>
          <div className="context">
            <h2>Video ad</h2>
            <p>Allure · June 2026</p>
            <a href="https://www.instagram.com/p/DZPuBhEAIIB/">Watch the film <Arrow /></a>
            <p className="image-note">The original video carries an AI label.</p>
            <Gallery photos={film} title="Magda Butrym · Film stills" />
          </div>
          <div>
            <h2>Where the ad sent people</h2>
            <p>I ran the film on Facebook and Instagram. A tap opened Instagram Direct, where shoppers could ask us about stock, shipping or returns.</p>
          </div>
          <div>
            <h2>Sales and acquisition costs</h2>
            <p>For every $10 we spent on ads, we took $100 in sales before costs. Ten sales is a small sample. I wouldn’t use it to predict what a bigger budget would bring in.</p>
            <Link href="/magazine/good-roas-for-meta-ads">What the 10× leaves out →</Link>
          </div>
        </Case>

        <Case id="allure-catalogue" brand="Allure" category="Catalogue ads"
          result={<>
            <Metric value="+129%" label="Instagram visits per 1,000 impressions vs Facebook" />
            <Metric value="12,438" label="Total landing page views" />
          </>}
          line="Instagram brought 29 page views per 1,000 impressions. Facebook brought 13, but showed the ad more than twice as often."
          visual={<Artwork kind="collection" photos={collection} />}>
          <div className="context">
            <h2>Meta Ads</h2>
            <p>24 Jul – 19 Dec 2026</p>
            <a href="https://alluresjcf.com/">Visit Allure <Arrow /></a>
            <Gallery photos={collection} title="Allure · Opening look and catalogue examples" />
          </div>
          <div>
            <h2>How the ad worked</h2>
            <p>We opened with a Sporty &amp; Rich outfit. Shoppers could swipe to see each piece with its price and a link to the shop.</p>
          </div>
          <div className="comparison">
            <h2>Landing page views per 1,000 impressions</h2>
            <div><span>Instagram</span><i /><b>28.86</b></div>
            <div><span>Facebook</span><i /><b>12.59</b></div>
            <Link href="/magazine/facebook-ads-vs-instagram-ads">See the full breakdown →</Link>
          </div>
        </Case>

        <Case id="hong-kong-badminton" brand="Hong Kong Parkview" category="Badminton"
          result={<span className="route">WhatsApp <span aria-hidden="true">→</span> CRM</span>}
          line="Players could ask about court times on WhatsApp. I helped the club keep track of those enquiries so staff could follow up."
          visual={court}>
          <div className="context">
            <h2>Lead generation</h2>
            <p>Tai Tam · Hong Kong</p>
            <p className="image-note">Badminton illustration</p>
            <a href="https://hongkongparkview.com/events/multipurpose-court/">View the court <Arrow /></a>
          </div>
          <div>
            <h2>Click-to-WhatsApp ads</h2>
            <p>We set up Meta ads that opened a chat with Parkview. A player could ask about court availability without having to find the club’s number.</p>
          </div>
          <div>
            <h2>Following up enquiries</h2>
            <p>We changed how the club logged enquiries in its customer database (CRM) so the team could follow up after the first chat.</p>
          </div>
        </Case>
      </section>

      <section className="service-note">
        <div>
          <h2>How I work</h2>
          <p>Before we run an ad, I’ll ask what you keep from a sale. That tells us how much we can spend to win a customer, including my fee.</p>
          <p>I write the ads, brief your designer and manage the campaigns myself. Every week we’ll look at what you spent and which enquiries turned into sales.</p>
          <div className="actions">
            <Link href="/facebook-ads-agency">What’s included <Arrow /></Link>
            <Link href="/proposal">See a sample proposal <Arrow /></Link>
          </div>
        </div>
        <figure>
          <Player title={video.title} poster={posterOf(short)} watch={watchUrl(short)} embed={embedUrl(short)} />
          <figcaption>
            <Link href="/magazine/how-many-ads-per-ad-set">Article &amp; transcript <Arrow /></Link>
            <span>{video.seconds} sec</span>
          </figcaption>
        </figure>
      </section>

      <section className="reading">
        <div>
          <h2>From my magazine</h2>
          <Link href="/magazine">Read Klimy Magazine <Arrow /></Link>
        </div>
        <div>
          <Link href="/magazine/facebook-ads-clicks-but-no-sales">I spent $673 on ads for my own shop. Nobody bought a thing.</Link>
          <Link href="/magazine/good-roas-for-meta-ads">How much of a 10× return do you get to keep?</Link>
          <Link href="/magazine/facebook-ads-for-clothing-brands">What I’d do first with a clothing brand</Link>
        </div>
      </section>

      <Invitation />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd({ "@graph": [website, publisher, person, videoSchema(short, SITE + "/")] }) }} />
    </>
  );
}
