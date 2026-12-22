"use client";

import Image from "next/image";
import { useId, useRef, useState } from "react";

export type Photo = {
  src: string;
  width: number;
  height: number;
  alt: string;
};

export function Gallery({ photos, title }: { photos: Photo[]; title: string }) {
  const box = useRef<HTMLDialogElement>(null);
  const strip = useRef<HTMLDivElement>(null);
  const label = useId();
  const [index, setIndex] = useState(0);

  function move(step: number) {
    const track = strip.current;
    if (!track) return;
    const next = (index + step + photos.length) % photos.length;
    track.scrollTo({ left: next * track.clientWidth });
  }

  return <>
    <button className="open-gallery" type="button" onClick={() => box.current?.showModal()}>
      View images ({photos.length})
    </button>
    <dialog ref={box} aria-labelledby={label} onKeyDown={e => {
      if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
        e.preventDefault();
        move(e.key === "ArrowRight" ? 1 : -1);
      }
    }} onClick={event => {
      if (event.target === box.current) box.current.close();
    }}>
      <div className="viewer">
        <div className="toolbar">
          <h2 id={label}>{title}</h2>
          <button type="button" onClick={() => box.current?.close()} aria-label="Close images">×</button>
        </div>
        <div className="frames" ref={strip}
          onScroll={({ currentTarget: track }) => {
            if (!track.clientWidth) return;
            const active = Math.round(track.scrollLeft / track.clientWidth);
            setIndex(Math.max(0, Math.min(active, photos.length - 1)));
          }}>
          {photos.map(photo => (
            <Image key={photo.src} unoptimized src={photo.src} alt={photo.alt} width={photo.width} height={photo.height} />
          ))}
        </div>
        <div className="toolbar">
          <button type="button" onClick={() => move(-1)} aria-label="Previous image">←</button>
          <span aria-live="polite" aria-atomic="true">{index + 1} / {photos.length}</span>
          <button type="button" onClick={() => move(1)} aria-label="Next image">→</button>
        </div>
      </div>
    </dialog>
  </>;
}
