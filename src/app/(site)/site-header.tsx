import Link from "next/link";
import { AUTHOR_PATH, INSTAGRAM_DM, PROFILES } from "@/content/site";
import { Menu } from "./menu";

export function Arrow() {
  return <svg viewBox="0 0 20 20" width="20" height="20" aria-hidden="true">
    <path d="M4 16 16 4M4.5 4H16v11.5" stroke="currentColor" fill="none" strokeWidth="1.65" />
  </svg>;
}

export function Mark() {
  return <svg className="mark" width="52" height="30" viewBox="0 0 54 30" fill="currentColor" aria-hidden="true">
    <path d="M0 0h8v12L18 0h9L14 15l13 15H17L8 19v11H0zm24 0h9l6 11 6-11h9L43 19v11h-8V19z"/>
  </svg>;
}

export function SiteHeader() {
  return (
    <header className="mast">
      <Link className="wordmark" href="/" aria-label="Klim Yadrintsev homepage"><Mark />Klim Yadrintsev</Link>
      <Menu>
        <Link href="/#work">Work</Link>
        <Link href={AUTHOR_PATH}>About me</Link>
        <Link href="/facebook-ads-agency">Services</Link>
        <Link href="/proposal">Proposal</Link>
        <Link href="/magazine">Magazine</Link>
      </Menu>
      <Link className="book" href="/apply">Book a call <Arrow /></Link>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer>
      <Link className="wordmark" href="/"><Mark />Klim Yadrintsev</Link>
      <nav aria-label="Contact">
        <a href={PROFILES[0]}>LinkedIn <Arrow /></a>
        <a href={PROFILES[1]}>Instagram <Arrow /></a>
        <a href={PROFILES[2]}>YouTube <Arrow /></a>
        <Link href="/privacy">Privacy</Link>
      </nav>
    </footer>
  );
}

export function Invitation() {
  return (
    <section className="invitation">
      <h2>What would you like<br /> to sell more of?</h2>
      <div>
        <p>Send me a link to your business. We can go through your ads together on a free 30-minute call.</p>
        <div className="actions">
          <Link href="/apply" className="button">Book a call <Arrow /></Link>
          <a href={INSTAGRAM_DM}>Message me on Instagram <Arrow /></a>
        </div>
      </div>
    </section>
  );
}
