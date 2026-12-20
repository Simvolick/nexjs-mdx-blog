"use client";

import Image from "next/image";
import { useState } from "react";

const headlines = [
  ["One more", "rally, Dad."],
  ["After school,", "on court."],
];

export function Badminton() {
  const [version, setVersion] = useState(0);
  return (
    <figure className="art">
      <div className="poster">
        <Image unoptimized src="/badminton-hong-kong.webp" width={1122} height={1402}
          alt="A player in red shorts reaches for a shuttlecock on a green court." />
        <div className="poster-type">
          <span>Junior badminton · Tai Tam</span>
          <div aria-live="polite" aria-atomic="true">
            <div key={version} className="slogan">
              {headlines[version][0]}<br /><em>{headlines[version][1]}</em>
            </div>
          </div>
        </div>
      </div>
      <figcaption>
        <span>Try the two headlines</span>
        <div className="switch" role="group" aria-label="Ad headline">
          {["A", "B"].map((letter, index) => (
            <button type="button" key={letter} onClick={() => setVersion(index)}
              aria-pressed={version === index} aria-label={"Headline " + letter}>{letter}</button>
          ))}
        </div>
      </figcaption>
    </figure>
  );
}
