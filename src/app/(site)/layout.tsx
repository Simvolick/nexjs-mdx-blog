import type { Metadata } from "next";
import localFont from "next/font/local";
import "./style.css";
import "./offer.css";

const manrope = localFont({
  src: "../fonts/manrope.woff2",
  weight: "200 800",
  display: "swap",
});

const title = "Facebook & Instagram Ads Consultant | Klim Yadrintsev";
const description = "I founded ELYTS and managed a $1M annual ad budget. See my Meta ads work for ELYTS, Allure and Hong Kong Parkview.";
export const metadata: Metadata = {
  title,
  description,
  metadataBase: new URL("https://www.klimy.co"),
  alternates: { canonical: "/" },
  openGraph: { type: "website", title, description, url: "/", siteName: "Klim Yadrintsev" },
  twitter: { card: "summary_large_image", title, description },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={manrope.className}>
      <body>{children}</body>
    </html>
  );
}
