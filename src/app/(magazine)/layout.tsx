import type { Metadata } from "next";
import localFont from "next/font/local";
import { Newsreader } from "next/font/google";
import Link from "next/link";
import { AUTHOR_PATH, MAGAZINE, SITE } from "@/content/site";
import { inTopic, TOPICS, type Topic } from "@/content/articles";
import "./magazine.css";

const manrope = localFont({ src: "../fonts/manrope.woff2", weight: "200 800", display: "swap", variable: "--sans" });
const newsreader = Newsreader({ subsets: ["latin"], style: ["normal", "italic"], axes: ["opsz"], display: "swap", variable: "--serif" });

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  // Discover and AI answers need permission to show the large image and full snippet.
  robots: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
  alternates: { types: { "application/rss+xml": "/feed.xml" } },
};

export default function MagazineLayout({ children }: { children: React.ReactNode }) {
  const topics = (Object.keys(TOPICS) as Topic[]).filter((topic) => inTopic(topic).length > 0);
  return (
    <html lang="en" className={`${manrope.variable} ${newsreader.variable}`}>
      <body>
        <a className="skip" href="#content">Skip to content</a>
        <header className="masthead">
          <Link className="title" href="/magazine">{MAGAZINE}</Link>
          <nav aria-label="Magazine navigation">
            <Link href="/" className="home"><span aria-hidden="true">←</span> Home</Link>
            {topics.map((topic) => <Link key={topic} href={`/magazine/topic/${topic}`}>{TOPICS[topic].name}</Link>)}
          </nav>
          <Link className="book" href="/apply">Book a call</Link>
        </header>
        <main id="content">{children}</main>
        <footer className="colophon">
          <p>{MAGAZINE} is written by <Link href={AUTHOR_PATH}>Klim Yadrintsev</Link>, who runs <Link href="/facebook-ads-agency">Facebook and Instagram ads for small businesses</Link>.</p>
          <nav aria-label="Footer"><Link href="/">Home</Link><a href="/feed.xml">RSS</a><Link href="/privacy">Privacy</Link></nav>
        </footer>
      </body>
    </html>
  );
}
