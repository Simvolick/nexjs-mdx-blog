"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

type CaseProps = {
  id: string;
  brand: string;
  category: string;
  result: ReactNode;
  line: string;
  visual: ReactNode;
  children: ReactNode;
};

export function Case({ id, brand, category, result, line, visual, children }: CaseProps) {
  const panel = useRef<HTMLDetailsElement>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    function showLinkedCase() {
      if (location.hash !== "#" + id || !panel.current) return;
      panel.current.open = true;
      panel.current.scrollIntoView({ block: "start" });
    }
    showLinkedCase();
    window.addEventListener("hashchange", showLinkedCase);
    return () => window.removeEventListener("hashchange", showLinkedCase);
  }, [id]);

  useEffect(() => {
    if (!copied) return;
    const timeout = setTimeout(() => setCopied(false), 2200);
    return () => clearTimeout(timeout);
  }, [copied]);

  async function copyLink(link: string) {
    try {
      await navigator.clipboard.writeText(link);
      setCopied(true);
    } catch {
      window.prompt("Copy this case link", link);
    }
  }

  return (
    <details ref={panel} id={id} onToggle={({ currentTarget }) => {
      if (!currentTarget.open) return;
      const { top, bottom } = currentTarget.getBoundingClientRect();
      if (bottom > window.innerHeight && top > 32) {
        currentTarget.scrollIntoView({
          block: "start",
          behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
        });
      }
    }}>
      <summary>
        <span className="brief">
          <span className="byline">
            <span className="brand">{brand}</span>
            <span className="category">{category}</span>
          </span>
          <span className="result">{result}</span>
          <span className="line">{line}</span>
          <span className="toggle">
            <span className="read">View case</span><span className="hide">Close case</span>
            <span className="plus" aria-hidden="true" />
          </span>
        </span>
        <span className="cover">{visual}</span>
      </summary>
      <div className="story">
        {children}
        <a className="copy" href={"#" + id} onClick={(event) => {
          if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
          event.preventDefault();
          void copyLink(event.currentTarget.href);
        }}>
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.3" aria-hidden="true">
            <path d="M6 5 8.5 2.5a3.54 3.54 0 0 1 5 5L11 10M5 6 2.5 8.5a3.54 3.54 0 0 0 5 5L10 11M5.5 10.5l5-5" />
          </svg>
          <span aria-live="polite">{copied ? "Link copied" : "Copy case link"}</span>
        </a>
      </div>
    </details>
  );
}
