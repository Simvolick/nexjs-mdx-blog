import Link from "next/link";
import { AUTHOR_PATH, INSTAGRAM_DM, PROFILES } from "@/content/site";

export function Arrow() {
  return <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true">
    <path d="M3 13 13 3M3.5 3H13v9.5" stroke="currentColor" fill="none" strokeWidth="1.5" />
  </svg>;
}

export function SiteHeader() {
  return (
    <header className="mast">
      <Link className="wordmark" href="/" aria-label="Klim Yadrintsev homepage">klimy<span>.</span>co</Link>
      <nav aria-label="Main">
        <Link href={AUTHOR_PATH}>About me</Link>
        <Link href="/#work">Work</Link>
        <Link href="/facebook-ads-agency">How I work</Link>
        <Link href="/proposal">Proposal</Link>
        <Link href="/magazine">Magazine</Link>
      </nav>
      <Link className="book" href="/apply">Book a call <span aria-hidden="true">→</span></Link>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer>
      <Link className="signoff" href={AUTHOR_PATH}>Klim Yadrintsev</Link>
      <nav aria-label="Contact">
        <a href={PROFILES[0]}>LinkedIn <Arrow /></a>
        <a href={PROFILES[1]}>Instagram <Arrow /></a>
        <Link href="/privacy">Privacy</Link>
      </nav>
    </footer>
  );
}

export function Invitation() {
  return (
    <section className="invitation">
      <h2>What would you like to sell more of?</h2>
      <div>
        <p>Send me a link to your business and tell me what you’ve tried. Or we can look at your ads together on a free 30-minute call.</p>
        <div className="actions">
          <Link href="/apply" className="button">Book a call <span aria-hidden="true">→</span></Link>
          <a href={INSTAGRAM_DM}>Message me on Instagram <Arrow /></a>
        </div>
      </div>
    </section>
  );
}
