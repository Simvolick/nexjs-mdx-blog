import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { AUTHOR, SITE } from "@/content/site";
import { SiteFooter, SiteHeader } from "./site-header";
import "./style.css";
import "./offer.css";

const inter = Inter({ subsets: ["latin"], display: "swap", variable: "--sans" });

const title = "Klim Yadrintsev | Facebook & Instagram Ads";
const description = "I run Facebook and Instagram ads for small and mid-sized businesses. See my work at ELYTS, Allure and Hong Kong Parkview, and a sample proposal.";
export const metadata: Metadata = {
  title,
  description,
  metadataBase: new URL(SITE),
  alternates: { canonical: "/" },
  openGraph: { type: "website", title, description, url: "/", siteName: AUTHOR },
  twitter: { card: "summary_large_image", title, description },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={inter.variable}>
      <body>
        <a className="skip" href="#main">Skip to content</a>
        <SiteHeader />
        <main id="main">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
