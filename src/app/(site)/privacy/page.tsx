import type { Metadata } from "next";
import { SiteHeader } from "../site-header";
import { INSTAGRAM_DM } from "@/content/site";

export const metadata: Metadata = {
  title: "Privacy | Klim Yadrintsev",
  description: "What klimy.co does with the name, email, website and ad spend you send through the booking form, who else handles them and how to have them deleted.",
  alternates: { canonical: "/privacy" },
};

export default function Privacy() {
  return (
    <main>
      <SiteHeader />
      <div className="legal">
        <h1>Privacy</h1>
        <h2>What you send</h2>
        <p>The booking form asks for your name, email, website or Instagram link, ad spend and what is going wrong. It also passes on which page you came from. I use the answers to prepare for our call and to reply to you. I don’t sell them.</p>
        <h2>Who else handles it</h2>
        <p>The site is hosted by Vercel. Form answers are passed to the tool I use to keep track of enquiries. Calls are booked on Calendly, which has its own privacy notice.</p>
        <h2>Cookies</h2>
        <p>The pages of this site set no advertising or analytics cookies.</p>
        <h2>See, correct or delete your details</h2>
        <p><a href={INSTAGRAM_DM}>Message me on Instagram</a> and I’ll take care of it.</p>
      </div>
    </main>
  );
}
