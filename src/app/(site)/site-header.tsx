import Image from "next/image";
import Link from "next/link";

export function SiteHeader({ quiet = false }: { quiet?: boolean }) {
  return (
    <header>
      <Link className="identity" href="/">
        <Image unoptimized src="/klim.webp" width={44} height={44} alt="" />
        Klim Yadrintsev
      </Link>
      {!quiet && (
        <nav aria-label="Main">
          <Link className="read-link" href="/magazine">Magazine</Link>
          <Link className="contact" href="/apply">Book a call</Link>
        </nav>
      )}
    </header>
  );
}
