import type { Metadata } from "next";
import { SiteHeader } from "../site-header";
import { INSTAGRAM_DM } from "@/content/site";

const title = "Privacy | Klim Yadrintsev";
const description = "What happens to the details you give when you book a call or message Klim Yadrintsev, who else handles them and how to have them deleted.";
export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/privacy" },
  openGraph: { type: "website", title, description, url: "/privacy", siteName: "Klim Yadrintsev" },
  twitter: { card: "summary_large_image", title, description },
};

export default function Privacy() {
  return (
    <main>
      <SiteHeader />
      <div className="legal">
        <h1>Privacy</h1>
        <h2>What you send</h2>
        <p>This site has no forms of its own. When you book a call, Calendly asks for your name and email and notes which page you came from. When you message me, I get what you write. I use it to prepare for our call and to reply to you. I don’t sell it.</p>
        <h2>Who else handles it</h2>
        <p>The site is hosted by Vercel. Calls are booked on Calendly and messages go through Instagram, and both have their own privacy notices. Some articles have a video. Nothing is loaded from YouTube until you press play, and after that YouTube’s privacy notice applies.</p>
        <h2>Cookies</h2>
        <p>The pages of this site set no advertising or analytics cookies.</p>
        <h2>See, correct or delete your details</h2>
        <p><a href={INSTAGRAM_DM}>Message me on Instagram</a> and I’ll take care of it.</p>
      </div>
    </main>
  );
}
