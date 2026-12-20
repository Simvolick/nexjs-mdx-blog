"use client";

import Image from "next/image";
import { useState } from "react";

const ads = [
  {
    image: "/allure-magda-butrym.jpg",
    alt: "The white Magda Butrym dress by the marina",
    width: 1080, height: 1920,
    label: "Allure, video ad",
    href: "https://www.instagram.com/p/DZPuBhEAIIB/",
  },
  {
    image: "/allure-catalogue.jpg",
    alt: "The Sporty & Rich look used for the first card of the Allure carousel",
    width: 768, height: 1109,
    label: "Allure, catalogue ad",
    href: "/allure-catalogue.jpg",
  },
];

export function Prints() {
  const [index, setIndex] = useState(0);
  const next = 1 - index;
  return (
    <figure>
      <button className="photos" type="button" onClick={() => setIndex(next)}
        aria-label={"Show " + ads[next].label}>
        {ads.map((ad, i) => (
          <span key={ad.image} className={i === index ? "front" : "back"} aria-hidden={i !== index}>
            <Image unoptimized src={ad.image} alt={ad.alt} width={ad.width} height={ad.height} loading="eager" />
          </span>
        ))}
      </button>
      <figcaption>
        <a href={ads[index].href} aria-live="polite">{ads[index].label} <span aria-hidden="true">↗</span></a>
        <button type="button" onClick={() => setIndex(next)} aria-label="Next Allure ad">
          {index + 1} / 2
          <svg width="26" height="14" viewBox="0 0 26 14" fill="none" aria-hidden="true">
            <path d="M0 7h24m-6-6 6 6-6 6" stroke="currentColor" strokeWidth="1.4"/>
          </svg>
        </button>
      </figcaption>
    </figure>
  );
}
