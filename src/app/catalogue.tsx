"use client";

import Image from "next/image";
import { useRef, useState } from "react";

const cards = [
  { src: "/allure-catalogue.jpg", label: "Opening card", alt: "The Sporty & Rich look that opened Allure’s carousel." },
  { src: "/allure-tee.webp", label: "Catalogue example", alt: "Pale blue Sporty & Rich T-shirt from Allure’s catalogue." },
  { src: "/allure-shorts.webp", label: "Catalogue example", alt: "Blue embroidered Sporty & Rich shorts from Allure’s catalogue." },
];

export function Catalogue() {
  const track = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);

  function move(step: number) {
    const strip = track.current;
    if (!strip) return;
    const next = (index + step + cards.length) % cards.length;
    strip.scrollTo({ left: next * strip.clientWidth });
  }

  return (
    <figure className="art catalogue">
      <div className="strip" ref={track} role="group" aria-label="Sporty & Rich catalogue" tabIndex={0}
        onScroll={({ currentTarget: strip }) => {
          if (!strip.clientWidth) return;
          const active = Math.round(strip.scrollLeft / strip.clientWidth);
          setIndex(Math.max(0, Math.min(active, cards.length - 1)));
        }}>
        {cards.map(({ src, alt }) => (
          <Image unoptimized key={src} src={src} width={768} height={1109} alt={alt} />
        ))}
      </div>
      <figcaption>
        <span aria-live="polite" aria-atomic="true">{cards[index].label} · {index + 1} / {cards.length}</span>
        <div className="switch">
          <button type="button" onClick={() => move(-1)} aria-label="Previous catalogue image">←</button>
          <button type="button" onClick={() => move(1)} aria-label="Next catalogue image">→</button>
        </div>
      </figcaption>
    </figure>
  );
}
