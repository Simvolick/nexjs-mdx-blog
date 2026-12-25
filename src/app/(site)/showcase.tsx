"use client";

import { useRef, useState, type ReactNode } from "react";

type Project = { id: string; title: string; caption: string; artwork: ReactNode };

export function Showcase({ projects }: { projects: Project[] }) {
  const [index, setIndex] = useState(0);
  const start = useRef<{x: number; y: number} | null>(null);
  const active = projects[index];

  function step(by: number) {
    setIndex(n => (n + by + projects.length) % projects.length);
  }

  return (
    <section className="showcase" aria-label="Featured campaigns" aria-roledescription="carousel"
      onKeyDown={event => {
        if (event.key === "ArrowRight") step(1);
        if (event.key === "ArrowLeft") step(-1);
      }}
      onTouchStart={event => {
        const t = event.touches[0];
        start.current = event.touches.length === 1 ? { x: t.clientX, y: t.clientY } : null;
      }}
      onTouchEnd={event => {
        if (!start.current) return;
        const t = event.changedTouches[0];
        const dx = t.clientX - start.current.x;
        const dy = t.clientY - start.current.y;
        if (Math.abs(dx) > Math.max(48, Math.abs(dy) * 1.3)) step(dx < 0 ? 1 : -1);
        start.current = null;
      }}>
      <a className="showcase-link" href={"#" + active.id}
        onClick={event => {
          if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
          const panel = document.getElementById(active.id);
          if (panel instanceof HTMLDetailsElement) panel.open = true;
        }}>
        <div className="still" key={active.id}>{active.artwork}</div>
        <div className="credit" aria-live="polite" aria-atomic="true">
          <h2>{active.title}<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true"><path d="M4 20 20 4M4 4H20v16" /></svg></h2>
          <p>{active.caption}</p>
        </div>
      </a>
      <div className="controls">
        <span>0{index + 1} <i /> 0{projects.length}</span>
        {[-1, 1].map(by => (
          <button type="button" key={by} aria-label={by === 1 ? "Next campaign" : "Previous campaign"}
            onClick={() => step(by)}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" aria-hidden="true">
              <path d="M3 12h17m-7-7 7 7-7 7" />
            </svg>
          </button>
        ))}
      </div>
    </section>
  );
}
