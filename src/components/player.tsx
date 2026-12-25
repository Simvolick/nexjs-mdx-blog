"use client";

import Image from "next/image";
import { useState } from "react";

/** A poster that becomes the YouTube player on click. Without JavaScript it is a plain link to YouTube. */
export function Player({ title, poster, watch, embed }: { title: string; poster: string; watch: string; embed: string }) {
  const [playing, setPlaying] = useState(false);
  if (playing) {
    return (
      <iframe
        className="player" src={`${embed}?autoplay=1&playsinline=1&rel=0`} title={title}
        allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowFullScreen
      />
    );
  }
  return (
    <a className="player" href={watch} aria-label={`Play video: ${title}`} onClick={(event) => {
      if (event.metaKey || event.ctrlKey || event.shiftKey) return;
      event.preventDefault();
      setPlaying(true);
    }}>
      <Image src={poster} alt="" width={720} height={1280} sizes="(max-width: 560px) 80vw, 270px" />
      <span aria-hidden="true"><svg viewBox="0 0 24 24" width="28" height="28"><path d="M8 5v14l11-7z" fill="currentColor" /></svg></span>
    </a>
  );
}
