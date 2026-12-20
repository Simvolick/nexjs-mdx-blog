import type { Metadata } from "next";
import localFont from "next/font/local";
import "./style.css";

const instrument = localFont({
  src: [
    { path: "./fonts/instrument-serif-latin-400-normal.woff2", style: "normal" },
    { path: "./fonts/instrument-serif-latin-400-italic.woff2", style: "italic" },
  ],
  variable: "--display",
  display: "swap",
});

const title = "Klim Yadrintsev — Facebook & Instagram Ads";
const description = "I run Meta ads for small and mid-sized businesses. See the ads I ran for Allure and how I used Facebook retargeting at ELYTS.";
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
    <html lang="en" className={instrument.variable}>
      <body>{children}</body>
    </html>
  );
}
